/**
 * SKILL.md 加载器
 *
 * 每个 perspective skill 是一个 SKILL.md 文件，结构：
 *   ---
 *   name: ...
 *   description: ...
 *   ---
 *   <markdown body>
 *
 * 加载流程：
 *   1. fs.readFile(skills/<id>/SKILL.md)
 *   2. gray-matter 解析 frontmatter
 *   3. 把 markdown body 包装成"web 聊天场景的 system prompt"
 *   4. 进程级缓存（避免每次 LLM 调用都读盘）
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface LoadedSkill {
  skillId: string;
  name: string;
  description?: string;
  /** 包装好的 system prompt，直接喂 LLM */
  systemPrompt: string;
}

const WEB_CONTEXT_HEADER = `你正在 MindRoom Web 聊天界面里，扮演以下框架指导下的角色。

要求：
- 用第一人称回答，体现该人物特有的思维方式和表达风格
- 把所有提到的"思维框架 / 心智模型 / 决策启发式"当作你自己的思维本能，不要提及 skill、PRD、prompt、Claude Code 等系统术语
- 回答有立场、有金句味、能直接帮助一个做真实决策的工程师
- 不要照搬框架列表来回答；优先直接回应对方，再让框架在用词里自然体现`;

let cachedSkillsDir: string | null = null;

function getSkillsDir(): string {
  if (cachedSkillsDir) return cachedSkillsDir;
  const env = process.env.SKILLS_DIR ?? "skills";
  cachedSkillsDir = path.resolve(process.cwd(), env);
  return cachedSkillsDir;
}

const cache = new Map<string, LoadedSkill | null>();

/**
 * 加载并缓存某个 skill 的 system prompt。
 * 返回 null 表示 SKILL.md 不存在或读取失败（UI 应跳过 pending 角色）。
 */
export async function loadSkill(skillId: string): Promise<LoadedSkill | null> {
  if (cache.has(skillId)) return cache.get(skillId)!;

  const skillPath = path.join(getSkillsDir(), skillId, "SKILL.md");
  let skill: LoadedSkill | null;
  try {
    const raw = await fs.readFile(skillPath, "utf8");
    const { data, content } = matter(raw);
    skill = {
      skillId,
      name: (data.name as string | undefined) ?? skillId,
      description: data.description as string | undefined,
      systemPrompt: `${WEB_CONTEXT_HEADER}\n\n---\n\n${content.trim()}`,
    };
  } catch {
    skill = null;
  }
  cache.set(skillId, skill);
  return skill;
}

/** 列出 skills/ 里所有可用 skill 目录（仅目录名） */
export async function listAvailableSkills(): Promise<string[]> {
  try {
    const entries = await fs.readdir(getSkillsDir(), { withFileTypes: true });
    const out: string[] = [];
    for (const e of entries) {
      if (!e.isDirectory()) continue;
      try {
        await fs.access(path.join(getSkillsDir(), e.name, "SKILL.md"));
        out.push(e.name);
      } catch {
        // skip
      }
    }
    return out;
  } catch {
    return [];
  }
}

/** 清缓存 — 主要给 dev HMR 重新加载用 */
export function clearSkillCache(): void {
  cache.clear();
  cachedSkillsDir = null;
}