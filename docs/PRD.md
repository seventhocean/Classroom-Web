# MindRoom PRD v0.1

> 在线虚拟人物聊天室：把 14 个 perspective skill 变成可对话的 AI 角色
>
> 作者：winter ｜ 状态：Draft ｜ 创建：2026-06-26

---

## 1. 背景

winter（运维工程师 + AI 自媒体）已通过 huashu-nuwa 蒸馏出 **14 个高质量 perspective skill**（芒格 / Naval / 乔布斯 / Karpathy / 张一鸣 / 张雪峰 / 冬天 / ...），并配套 1 个"多角色调度型" skill（dbs-chatroom-austrian）。

**问题**：这些 skill 目前只能在 Claude Code 里手动触发（"用芒格的视角"），无法：
- 主动选择跟谁聊
- 多人同时讨论
- 持续对话 + 历史回溯
- 跨设备访问

**机会**：把这些 skill 包装成**网页聊天产品**，既是自用工具，也是个人 IP 转型的代表作。

---

## 2. 目标与范围

### 2.1 项目目标（按优先级）

| 优先级 | 目标 | 验证方式 |
|---|---|---|
| **P0** | 1v1 单聊跑通，跟任一 perspective 角色对话 | 浏览器能跟芒格聊一个真实决策 |
| **P0** | 1vN 圆桌跑通，让多个角色辩论 | 3 人圆桌讨论"AI 自媒体要不要做" |
| **P1** | 远端部署，自己随时用 | 手机浏览器可访问 |
| **P1** | 对话沉淀到 Obsidian | 每段对话自动归档到 vault |
| **P2** | 跟个人 IP 战略咬合 | 5 平台内容钩子（"我让 X 和 Y 讨论 Z"）|
| **P3** | 商用（暂不做） | 待个人用跑通后评估 |

### 2.2 范围

**做**：
- 个人用（自己 + 可选密码保护后给可信的人）
- 14 个 perspective 角色 1v1
- 多角色 1vN 圆桌（≤5 人）
- 对话历史持久化
- 远端部署 + 跨设备访问
- 对话导出到 Obsidian

**不做**（v0.1 阶段）：
- ❌ 多用户系统、用户注册
- ❌ 付费订阅、变现
- ❌ 移动端 App
- ❌ 语音/视频
- ❌ 商用合规化（角色命名、肖像权）

---

## 3. 用户与场景

### 3.1 主用户

**winter（自己）**——INTJ 运维工程师，做决策前习惯多角度思考。

### 3.2 核心使用场景

| 场景 | 描述 | 触发 |
|---|---|---|
| **决策辅助** | "我要不要 X？" → 问芒格/Naval/张一鸣 | 真实决策点 |
| **学习借脑** | "我怎么看不懂 Y？" → 问费曼/Karpathy | 学习新技术时 |
| **创作辅助** | "怎么讲好 Z 故事？" → 问乔布斯/宝玉 | 写文章/做内容 |
| **圆桌讨论** | "X、Y、Z 三人怎么吵起来的？" | 任何开放话题 |
| **IP 内容生产** | "我让巴菲特和张一鸣讨论 AI" | 推文/小红书素材 |

### 3.3 用户故事

> **故事 1（决策辅助）**
> 作为 winter，我打开 MindRoom，选"芒格"，问"我该不该从运维转 AI Builder？"
> 芒格基于其逆向思维+多元模型框架给我反馈，**这是真实可用的决策辅助**。

> **故事 2（圆桌辩论）**
> 作为 winter，我发起一个"AI 自媒体要不要做"的圆桌，选"张一鸣 / 张雪峰 / 冬天"
> 3 个角色基于各自框架轮流发言，**我看到不同视角的碰撞，自己做决定**。

> **故事 3（IP 内容）**
> 作为 winter，我让"Karpathy + Musk + 张一鸣"讨论"AI 是否会取代程序员"
> 把精彩对话截图发推，**变成一条"我做了个和名人聊天的网站"的内容钩子**。

---

## 4. 功能需求

### 4.1 MVP（v0.1）— 1 周

| 编号 | 功能 | 说明 |
|---|---|---|
| F1 | **1v1 聊天** | 选一个角色，开始对话 |
| F2 | **角色选择器** | 14 个 perspective 角色列表（图标 + 简介）|
| F3 | **对话历史持久化** | SQLite 或 md 文件存每段对话 |
| F4 | **基础 UI** | 聊天界面 + 输入框 + 历史侧边栏 |
| F5 | **LLM 路由** | 默认 Claude Sonnet 4.5，可配置 |

### 4.2 v0.2 — 1-2 周

| 编号 | 功能 | 说明 |
|---|---|---|
| F6 | **1vN 圆桌** | 选 2-5 个角色，发起讨论 |
| F7 | **预制场景** | 奥派聊天室（哈耶克×米塞斯×Claude）等 |
| F8 | **对话导出 Obsidian** | 一键导出到 vault 目录 + wikilink |
| F9 | **远端部署** | 服务器跑服务 + Cloudflare Tunnel |
| F10 | **基本鉴权** | 密码保护（防陌生人访问）|

### 4.3 v0.3（可选，未来）— 不在 v0.1 范围

- F11：`huashu-nuwa` 集成（动态造新人）
- F12：对话 → 内容自动生成（推文/小红书）
- F13：模型路由（按角色选择不同模型）
- F14：思考过程展示（CoT）

---

## 5. 非功能需求

### 5.1 性能

| 指标 | 目标 |
|---|---|
| 1v1 响应时间 | < 5s（Claude Sonnet 4.5）|
| 1vN 3 人圆桌 | < 30s（每轮）|
| 1vN 5 人圆桌 | < 60s（每轮）|
| 并发（个人用） | 1-2 个会话即可 |

### 5.2 安全

- 远端访问加 basic auth
- API key 仅服务端持有
- 不收集用户数据（个人用）
- skills 目录只读访问

### 5.3 部署

- 本地：`pnpm dev`
- 远端：服务器 + PM2 + Nginx/Cloudflare Tunnel
- HTTPS：Cloudflare 全程代理

### 5.4 可观测性

- 服务端日志（每次 LLM 调用）
- Token 用量统计（成本控制）
- 错误捕获（前端 + 后端）

---

## 6. 技术架构

### 6.1 技术栈

| 层 | 选型 | 理由 |
|---|---|---|
| 前端 | Next.js 15 (App Router) | 已熟悉，HMR 快 |
| 样式 | Tailwind + shadcn/ui | 快、好看 |
| 后端 | Next.js API Routes | 全栈一体 |
| LLM | Claude Sonnet 4.5（主）| 质量稳定 |
| 备选 LLM | GLM-5 / DeepSeek V4 | 成本节省 |
| 存储 | SQLite（better-sqlite3）或 md 文件 | 个人用够用 |
| 部署 | 本地 dev + 远端 PM2 | 已熟悉 |
| 反代 | Cloudflare Tunnel | 已用 |

### 6.2 关键模块

```
┌─────────────────────────────────────────┐
│  Frontend (Next.js)                      │
│  ├─ 角色选择器（14 个 perspective）     │
│  ├─ 1v1 聊天 UI                         │
│  └─ 1vN 圆桌 UI                         │
└─────────────────────────────────────────┘
                  ↓ API
┌─────────────────────────────────────────┐
│  Backend (Next.js API Routes)            │
│  ├─ /api/chat        1v1 接口          │
│  ├─ /api/roundtable  1vN 接口          │
│  └─ /api/scenes      预制场景接口      │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│  Lib（核心库）                           │
│  ├─ lib/skills.ts    加载 SKILL.md      │
│  ├─ lib/llm.ts       LLM 路由           │
│  ├─ lib/characters.ts 角色清单          │
│  └─ lib/db.ts        SQLite 封装        │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│  skills/（复制即终态）                   │
│  └─ <14 perspective + 1 scene>          │
│     └─ SKILL.md                         │
└─────────────────────────────────────────┘
```

### 6.3 关键数据流

#### 1v1 数据流

```
用户选择"芒格" + 输入"我该不该从运维转 AI Builder？"
        ↓
[前端] POST /api/chat
        ↓
[后端] loadSkill('munger-perspective') 
       → fs.readFile('skills/munger-perspective/SKILL.md')
       → 去除 YAML frontmatter
       → 包装 web 场景提示
       → 得到 systemPrompt
        ↓
[后端] callLLM(systemPrompt, messages)
       → fetch Anthropic API
        ↓
[前端] 渲染芒格的回复
```

#### 1vN 圆桌数据流

```
用户选 3 个角色 + 输入"AI 自媒体要不要做"
        ↓
[后端] 循环 3 轮 × 3 角色 = 9 次 LLM 调用
       每轮：
         - 加载该角色的 systemPrompt
         - context = 前面所有发言拼接
         - callLLM → 拿到回复
         - history.push(speaker, content)
         - context += `[${speaker}]: ${content}\n\n`
        ↓
[前端] 流式展示 9 段对话
```

---

## 7. 关键决策（已定）

| 决策 | 结论 | 理由 |
|---|---|---|
| **Skill 同步策略** | 复制即终态 | 部署在服务器后 skills/ 自包含，不需与本地 `~/.claude/skills` 同步 |
| **dbs-chatroom-austrian 处理** | 当预制场景，1vN 实现 3 人轮换 | 它是"主持人调度型"而非单角色 |
| **LLM 选型** | Claude Sonnet 4.5 为主，备选 GLM-5/DeepSeek | 质量稳定 + 成本可控 |
| **存储** | 优先 md 文件（Obsidian 友好），SQLite 备选 | 直接 wikilink 到 vault 知识网络 |
| **部署协议** | HTTPS（不走 SSH）| 当前网络环境只允许 HTTP 代理出网 |
| **范围** | 个人用 + IP 准备，暂不商用 | 规避合规风险，聚焦打磨产品 |

---

## 8. 项目结构

```
Classroom-Web/
├── skills/                              # 14 perspective + 1 scene
│   ├── munger-perspective/SKILL.md
│   ├── naval-perspective/SKILL.md
│   ├── steve-jobs-perspective/SKILL.md
│   ├── andrej-karpathy-perspective/SKILL.md
│   ├── elon-musk-perspective/SKILL.md
│   ├── paul-graham-perspective/SKILL.md
│   ├── ilya-sutskever-perspective/SKILL.md
│   ├── feynman-perspective/SKILL.md
│   ├── taleb-perspective/SKILL.md
│   ├── mrbeast-perspective/SKILL.md
│   ├── zhang-yiming-perspective/SKILL.md
│   ├── zhangxuefeng-perspective/SKILL.md
│   ├── winter-perspective/SKILL.md
│   ├── sun-yuchen-perspective/SKILL.md
│   └── dbs-chatroom-austrian/SKILL.md
│
├── src/
│   ├── app/
│   │   ├── page.tsx                     # 主页（角色选择 + 1v1）
│   │   ├── roundtable/page.tsx          # 1vN 圆桌
│   │   └── api/
│   │       ├── chat/route.ts            # 1v1
│   │       └── roundtable/route.ts      # 1vN
│   │
│   └── lib/
│       ├── skills.ts                    # SKILL.md 加载器
│       ├── llm.ts                       # LLM 调用
│       ├── characters.ts                # 角色清单
│       └── db.ts                        # 存储
│
├── docs/
│   └── PRD.md                           # 本文件
│
├── .env.local                           # ANTHROPIC_API_KEY
├── package.json
└── README.md
```

---

## 9. 角色清单（14 个 perspective + 1 个预制场景）

| ID | 显示名 | Skill 名 | 一句话定位 |
|---|---|---|---|
| munger | 查理·芒格 | munger-perspective | 逆向思维 + 多元模型 |
| naval | Naval | naval-perspective | 杠杆 + 特定知识 |
| jobs | 乔布斯 | steve-jobs-perspective | 产品 + Stay Hungry |
| karpathy | Karpathy | andrej-karpathy-perspective | 工程现实主义 |
| musk | 马斯克 | elon-musk-perspective | 第一性原理 + 五步算法 |
| pg | Paul Graham | paul-graham-perspective | 创业 + 写作 |
| ilya | Ilya | ilya-sutskever-perspective | AGI + 安全 |
| feynman | 费曼 | feynman-perspective | 理解验证 + 反自欺 |
| taleb | 塔勒布 | taleb-perspective | 反脆弱 + 尾部风险 |
| beast | MrBeast | mrbeast-perspective | YouTube 流量公式 |
| zhangym | 张一鸣 | zhang-yiming-perspective | Context + 延迟满足 |
| zhangxf | 张雪峰 | zhangxuefeng-perspective | 教育选择 + 阶层流动 |
| sunyc | 孙宇晨 | sun-yuchen-perspective | 注意力经济 + 营销 |
| winter | 冬天 | winter-perspective | 运维 + AI 转型（自己）|
| austrian | 奥派聊天室 | dbs-chatroom-austrian | 哈耶克×米塞斯×Claude（预制）|

---

## 10. 里程碑

| 阶段 | 时间 | 交付 |
|---|---|---|
| **M0：项目初始化** | Day 0 | Next.js 起项目 + skills 复制 + 4 个核心 lib |
| **M1：1v1 跑通** | Day 1-2 | 跟芒格/Naval 等单聊 |
| **M2：UI + 角色完整** | Day 3-4 | 14 角色选择器 + 聊天 UI + 历史 |
| **M3：远端部署** | Day 5-6 | 服务器 + Cloudflare Tunnel + basic auth |
| **M4：1vN 圆桌** | Day 7-8 | 多角色辩论模式 |
| **M5：Obsidian 导出** | Day 9-10 | 对话自动归档到 vault |
| **M6：自用验证** | Day 11-14 | 自己用 1-2 周，收集改进点 |
| **M7：内容钩子** | 持续 | 用 5 平台讲"和名人聊天的网站"故事 |

---

## 11. 风险与限制

| 风险 | 影响 | 缓解 |
|---|---|---|
| **LLM API 成本** | 1vN 圆桌单次可能 $0.5+ | 限定每轮 ≤3 人 × 3 轮，监控用量 |
| **网络代理限制** | 远端服务器部署时也可能要代理 | 服务器开 v2rayN + 走 HTTPS |
| **Skill 内容漂移** | `~/.claude/skills` 更新后项目里不会同步 | 个人用可接受；未来可加 sync 脚本 |
| **角色混淆** | 多个 perspective 输出风格接近 | 1vN 强制开启"显示 speaker name" |
| **商用合规** | 真名 + 思维框架做虚拟人物 | v0.1 不商用，规避 |
| **数据丢失** | 个人用，没备份 | 定期 git commit 对话历史 |

---

## 12. 成功指标

### v0.1 阶段（1 周内）

- [ ] 浏览器能跟 14 个角色 1v1 聊天
- [ ] 单次对话响应 < 5s
- [ ] 本地历史持久化（重启不丢）

### v0.2 阶段（2 周内）

- [ ] 1vN 圆桌跑通
- [ ] 远端可访问（手机浏览器）
- [ ] 至少 1 篇推文/小红书基于对话产出

### 长期（个人 IP 角度）

- [ ] "我做了个和名人聊天的网站"成为个人标签之一
- [ ] 1-2 个有影响力的对话片段被转发
- [ ] 作品被商单方/同行引用

---

## 13. 不做的事（v0.1 明确排除）

- ❌ 用户系统 / 多租户
- ❌ 付费 / 订阅 / 变现
- ❌ 移动 App / 原生客户端
- ❌ 语音 / 视频 / 多模态
- ❌ 商用合规化（角色名、肖像权）
- ❌ skill 自动同步（复制即终态）
- ❌ huashu-nuwa 在线版（v0.3 才考虑）

---

## 14. 附录

### 附录 A：参考资源

- **本地 skills**：`~/.claude/skills/`（14 perspective + 1 scene）
- **本仓库仓库**：`https://github.com/seventhocean/Classroom-Web`
- **对标分析**：`Owner_known/05-头部文章/00_对标分析/`（卡兹克/宝玉/花叔）
- **个人 IP 战略**：`Owner_known/01-个人剖析/01_个人定位/6月24日晚战略基准.md`
- **网络环境**：VPN 强制 + 走 HTTP 代理（127.0.0.1:10808）
- **服务器**：已有（用户自管）

### 附录 B：未来演进路径

```
v0.1 跑通 → v0.2 圆桌 → v0.3 集成 huashu-nuwa
                    ↓
        个人用 1-2 个月 → 收集真实使用反馈
                    ↓
        评估商用（用户量 / 付费意愿 / 合规方案）
                    ↓
            转型为 SaaS 或保持个人作品
```

### 附录 C：相关 Skill 速查

| 场景 | 调用的 skill |
|---|---|
| 想加更多 perspective | `huashu-nuwa` 蒸馏新人物 |
| 不知道选谁聊天 | `dbs-deconstruct` 拆解问题再选视角 |
| 想做内容钩子 | `dbs-content` / `dbs-hook` |
| 写技术文章时引用对话 | `baoyu-format-markdown` / `baoyu-post-to-wechat` |
| 评估商用可行性 | `dbs-diagnosis` / `dbs-goal` |

---

**版本**：v0.1 Draft
**最后更新**：2026-06-26
**下次评审**：M1 完成后（Day 2）
