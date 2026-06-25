/**
 * MindRoom 占位首页 — M0
 *
 * 当前态：展示 13 个 perspective + 1 个 scene 角色卡片
 *         标注哪个 skill 缺失
 * 下一步（M1）：点卡片进 /chat/[characterId]，调 /api/chat 单聊
 * 下一步（M2）：接 shadcn 卡片样式 + 真实 avatar
 */

import Link from "next/link";
import { listCharacters } from "@/lib/characters";

export default function HomePage() {
  const perspectives = listCharacters({ type: "perspective" });
  const scenes = listCharacters({ type: "scene" });

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-12">
        <p className="font-display text-4xl text-ink">MindRoom</p>
        <p className="mt-3 max-w-xl text-body">
          在线虚拟人物聊天室。选一个角色跟她聊一个真实决策 ——
          芒格会给你逆向思维、Naval 会给你杠杆、张一鸣会给你 Context。
        </p>
        <p className="mt-3 text-sm text-muted">
          <span className="font-mono">M0</span>：脚手架已就绪 ·{" "}
          <span className="text-primary">M1 单聊</span> 即将接入
        </p>
      </header>

      <section className="mb-12">
        <h2 className="mb-4 text-lg text-body-strong">Perspective · 1v1</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {perspectives.map((c) => (
            <Card key={c.id} character={c} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg text-body-strong">Scene · 1vN 预制场景</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {scenes.map((c) => (
            <Card key={c.id} character={c} />
          ))}
        </div>
      </section>
    </main>
  );
}

function Card({
  character,
}: {
  character: ReturnType<typeof listCharacters>[number];
}) {
  const pending = character.pending === true;
  return (
    <Link
      href={`#`}
      aria-disabled={pending}
      className={
        "block rounded-md border border-hairline bg-surface-soft p-4 transition hover:border-primary/60 hover:bg-surface-card " +
        (pending ? "pointer-events-none opacity-50" : "")
      }
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl leading-none">{character.emoji}</span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-base text-ink">{character.name}</p>
          <p className="mt-1 truncate text-sm text-muted">{character.tagline}</p>
          <p className="mt-2 font-mono text-[11px] text-muted-soft">
            {character.skillId}
            {pending ? " · pending" : ""}
          </p>
        </div>
      </div>
    </Link>
  );
}