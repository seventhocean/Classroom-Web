/**
 * 角色清单 — MindRoom v0.1
 *
 * 数据来源：docs/PRD.md §9（13 perspective + 1 scene）。
 * sun-yuchen-perspective 暂缺（skills/ 里没有），已从 v0.1 除名，后续蒸馏后再补。
 *
 * 每个 Character 对应 skills/<skillId>/SKILL.md，
 * lib/skills.ts 会读这个目录拿到 system prompt。
 */

export type CharacterType = "perspective" | "scene";

export interface Character {
  /** 短 id，URL 友好 */
  id: string;
  /** 显示名 */
  name: string;
  /** 对应 skills/ 下的子目录名 */
  skillId: string;
  /** 一句话定位（来自 PRD §9） */
  tagline: string;
  /** perspective：单角色；scene：多角色预制场景 */
  type: CharacterType;
  /** 临时视觉标识，M2 替换为真实 avatar */
  emoji: string;
  /** tailwind 色板 key（来自 lib 设计 token） */
  color: string;
  /** 仅 scene：参与角色 id 列表（用 character.id） */
  sceneParticipants?: string[];
  /** 是否在 skills/ 里已就绪 — false 表示 skill 缺失，UI 应禁用 */
  pending?: boolean;
}

export const CHARACTERS: Character[] = [
  {
    id: "munger",
    name: "查理·芒格",
    skillId: "munger-perspective",
    tagline: "逆向思维 + 多元模型",
    type: "perspective",
    emoji: "🧓",
    color: "primary",
  },
  {
    id: "naval",
    name: "Naval",
    skillId: "naval-perspective",
    tagline: "杠杆 + 特定知识",
    type: "perspective",
    emoji: "🕊",
    color: "primary",
  },
  {
    id: "jobs",
    name: "乔布斯",
    skillId: "steve-jobs-perspective",
    tagline: "产品 + Stay Hungry",
    type: "perspective",
    emoji: "🍎",
    color: "primary",
  },
  {
    id: "karpathy",
    name: "Karpathy",
    skillId: "andrej-karpathy-perspective",
    tagline: "工程现实主义",
    type: "perspective",
    emoji: "🧠",
    color: "primary",
  },
  {
    id: "musk",
    name: "马斯克",
    skillId: "elon-musk-perspective",
    tagline: "第一性原理 + 五步算法",
    type: "perspective",
    emoji: "🚀",
    color: "primary",
  },
  {
    id: "pg",
    name: "Paul Graham",
    skillId: "paul-graham-perspective",
    tagline: "创业 + 写作",
    type: "perspective",
    emoji: "✍",
    color: "primary",
  },
  {
    id: "ilya",
    name: "Ilya",
    skillId: "ilya-sutskever-perspective",
    tagline: "AGI + 安全",
    type: "perspective",
    emoji: "🔮",
    color: "primary",
  },
  {
    id: "feynman",
    name: "费曼",
    skillId: "feynman-perspective",
    tagline: "理解验证 + 反自欺",
    type: "perspective",
    emoji: "🎓",
    color: "primary",
  },
  {
    id: "taleb",
    name: "塔勒布",
    skillId: "taleb-perspective",
    tagline: "反脆弱 + 尾部风险",
    type: "perspective",
    emoji: "🦃",
    color: "primary",
  },
  {
    id: "beast",
    name: "MrBeast",
    skillId: "mrbeast-perspective",
    tagline: "YouTube 流量公式",
    type: "perspective",
    emoji: "🎬",
    color: "primary",
  },
  {
    id: "zhangym",
    name: "张一鸣",
    skillId: "zhang-yiming-perspective",
    tagline: "Context + 延迟满足",
    type: "perspective",
    emoji: "📈",
    color: "primary",
  },
  {
    id: "zhangxf",
    name: "张雪峰",
    skillId: "zhangxuefeng-perspective",
    tagline: "教育选择 + 阶层流动",
    type: "perspective",
    emoji: "📚",
    color: "primary",
  },
  {
    id: "winter",
    name: "冬天",
    skillId: "winter-perspective",
    tagline: "运维 + AI 转型（自己）",
    type: "perspective",
    emoji: "❄️",
    color: "primary",
  },
  // ── 预制场景（1vN 多角色） ────────────────────────────
  {
    id: "austrian",
    name: "奥派聊天室",
    skillId: "dbs-chatroom-austrian",
    tagline: "哈耶克 × 米塞斯 × Claude 三人对话",
    type: "scene",
    emoji: "🏛",
    color: "primary",
    sceneParticipants: ["hayek", "mises", "claude"],
  },
];

export function getCharacter(id: string): Character | undefined {
  return CHARACTERS.find((c) => c.id === id);
}

export function listCharacters(filter?: {
  type?: CharacterType;
  /** 排除 pending=true（skill 未就绪）的角色 */
  skipPending?: boolean;
}): Character[] {
  return CHARACTERS.filter((c) => {
    if (filter?.type && c.type !== filter.type) return false;
    if (filter?.skipPending && c.pending) return false;
    return true;
  });
}

export function isScene(char: Character): boolean {
  return char.type === "scene" || Array.isArray(char.sceneParticipants);
}