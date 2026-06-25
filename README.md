# MindRoom

> 在线虚拟人物聊天室 — 把 14 个 perspective skill 变成可对话的 AI 角色

winter（运维 + AI 自媒体）已通过 huashu-nuwa 蒸馏出 13 个 perspective skill + 1 个 multi-speaker scene，做成网页聊天产品。既是自用决策辅助工具，也是个人 IP 转型的代表作。完整 PRD 见 [`docs/PRD.md`](./docs/PRD.md)，前端设计规范见 [`DESIGN.md`](./DESIGN.md)。

---

## 当前进度

| 里程碑 | 状态 | 内容 |
|---|---|---|
| **M0 项目初始化** | ✅ 完成 | Next.js 15 脚手架 + 14 个 skill 复制 + 4 个核心 lib |
| M1 1v1 跑通 | ⏳ 下一步 | 跟芒格/Naval 等单聊 |
| M2 UI + 角色完整 | | 14 角色选择器 + 聊天 UI + 历史 |
| M3 远端部署 | | 服务器 + Cloudflare Tunnel + basic auth |
| M4 1vN 圆桌 | | 多角色辩论 |
| M5 Obsidian 导出 | | 对话自动归档到 vault |

---

## 技术栈

| 层 | 选型 |
|---|---|
| 前端 | Next.js 15 (App Router) + React 19 + Tailwind |
| 后端 | Next.js API Routes（全栈一体） |
| LLM | GLM-4.6（主）/ DeepSeek（备）/ Anthropic Sonnet 4.5（M1+ 启用）|
| 存储 | SQLite (better-sqlite3) |
| Skills 来源 | `~/.claude/skills/` 复制即终态 → `skills/<id>/SKILL.md` |

---

## 项目结构

```
Classroom-Web/
├── skills/                          # 14 个 skill（13 perspective + 1 scene），复制即终态
│   ├── munger-perspective/SKILL.md
│   ├── naval-perspective/SKILL.md
│   └── ...
├── src/
│   ├── app/
│   │   ├── layout.tsx              # 全局布局（DESIGN palette）
│   │   ├── globals.css             # Tailwind base + token
│   │   ├── page.tsx                # 首页：角色卡片占位
│   │   └── api/                    # M1：chat / roundtable / scenes
│   └── lib/                        # 4 个核心 lib
│       ├── characters.ts           # 13 + 1 角色清单
│       ├── skills.ts               # SKILL.md 加载 + frontmatter 解析 + 缓存
│       ├── llm.ts                  # LLM 路由（OpenAI 兼容协议，GLM/DeepSeek/Anthropic）
│       └── db.ts                   # SQLite 封装（conversations + messages）
├── data/mindroom.db                # SQLite（gitignored）
├── docs/PRD.md
├── DESIGN.md
└── .env.local                      # API keys（复制自 .env.local.example）
```

---

## 快速启动

```bash
# 1. 装依赖
npm install

# 2. 配 env
cp .env.local.example .env.local
#   编辑 .env.local，至少填一个：
#   - LLM_PROVIDER=glm   + GLM_API_KEY=...      （z.ai 控制台）
#   - LLM_PROVIDER=deepseek + DEEPSEEK_API_KEY=... （DeepSeek 平台）

# 3. 跑 dev
npm run dev
# → http://localhost:3000 看到角色卡片
```

> 默认走 GLM（OpenAI 兼容协议）。Sonnet 4.5 等 Anthropic 模型在 M1 验证质量时再启用。

---

## 关键设计决策

| 决策 | 结论 |
|---|---|
| Skill 同步策略 | 复制即终态 — `skills/` 自包含，不依赖 `~/.claude/skills` |
| LLM 默认 provider | GLM（成本可控、OpenAI 兼容协议）；M1 验证质量再切 Anthropic |
| 存储 | SQLite (better-sqlite3)；M5 导出 Obsidian 时再转 md |
| sun-yuchen-perspective | skill 暂缺，v0.1 除名；后续 huashu-nuwa 蒸馏再补 |
| 部署协议 | HTTPS only — 当前网络环境 22 端口受限 |

---

## 角色（v0.1）

| ID | 显示名 | 一句话 |
|---|---|---|
| munger | 查理·芒格 | 逆向思维 + 多元模型 |
| naval | Naval | 杠杆 + 特定知识 |
| jobs | 乔布斯 | 产品 + Stay Hungry |
| karpathy | Karpathy | 工程现实主义 |
| musk | 马斯克 | 第一性原理 + 五步算法 |
| pg | Paul Graham | 创业 + 写作 |
| ilya | Ilya | AGI + 安全 |
| feynman | 费曼 | 理解验证 + 反自欺 |
| taleb | 塔勒布 | 反脆弱 + 尾部风险 |
| beast | MrBeast | YouTube 流量公式 |
| zhangym | 张一鸣 | Context + 延迟满足 |
| zhangxf | 张雪峰 | 教育选择 + 阶层流动 |
| winter | 冬天 | 运维 + AI 转型（自己） |
| austrian（scene） | 奥派聊天室 | 哈耶克 × 米塞斯 × Claude 三人对话 |

---

**仓库**：https://github.com/seventhocean/Classroom-Web
**版本**：v0.1 M0
**最后更新**：2026-06-26