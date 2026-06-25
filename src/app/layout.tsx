import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MindRoom",
  description:
    "在线虚拟人物聊天室 — 把 14 个 perspective skill 变成可对话的 AI 角色",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}