/**
 * SQLite 存储 — better-sqlite3 封装
 *
 * Schema：
 *   conversations(id, type, character_id, title, created_at, updated_at)
 *   messages(id, conversation_id, role, speaker, content, created_at)
 *
 * 用法：先 getDb()，会自动建库 + migrate。后续所有函数复用单例连接。
 */

import Database from "better-sqlite3";
import path from "node:path";
import fs from "node:fs";

export type ConversationType = "1v1" | "roundtable";
export type MessageRole = "user" | "assistant" | "system";

export interface Conversation {
  id: string;
  type: ConversationType;
  characterId: string | null;
  title: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  role: MessageRole;
  speaker: string | null;
  content: string;
  createdAt: string;
}

// better-sqlite3 类型定义把 Database 既作 class default export 又作 namespace（Database.Database）
let conn: Database.Database | null = null;

function getDbPath(): string {
  const env = process.env.DATABASE_URL ?? "data/mindroom.db";
  return path.resolve(process.cwd(), env);
}

export function getDb(): Database.Database {
  if (conn) return conn;
  const dbPath = getDbPath();
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const c = new Database(dbPath);
  c.pragma("journal_mode = WAL");
  c.pragma("foreign_keys = ON");
  migrate(c);
  conn = c;
  return conn;
}

function migrate(c: Database.Database): void {
  c.exec(`
    CREATE TABLE IF NOT EXISTS conversations (
      id            TEXT PRIMARY KEY,
      type          TEXT NOT NULL,
      character_id  TEXT,
      title         TEXT,
      created_at    TEXT NOT NULL,
      updated_at    TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_conv_character ON conversations(character_id);
    CREATE INDEX IF NOT EXISTS idx_conv_updated    ON conversations(updated_at DESC);

    CREATE TABLE IF NOT EXISTS messages (
      id              TEXT PRIMARY KEY,
      conversation_id TEXT NOT NULL,
      role            TEXT NOT NULL,
      speaker         TEXT,
      content         TEXT NOT NULL,
      created_at      TEXT NOT NULL,
      FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS idx_msg_conv ON messages(conversation_id, created_at);
  `);
}

function uuid(): string {
  return crypto.randomUUID();
}

function now(): string {
  return new Date().toISOString();
}

// ── Conversations ──────────────────────────────────────────────

export function createConversation(params: {
  type: ConversationType;
  characterId?: string | null;
  title?: string | null;
}): Conversation {
  const id = uuid();
  const ts = now();
  getDb()
    .prepare(
      `INSERT INTO conversations (id, type, character_id, title, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
    )
    .run(id, params.type, params.characterId ?? null, params.title ?? null, ts, ts);
  return {
    id,
    type: params.type,
    characterId: params.characterId ?? null,
    title: params.title ?? null,
    createdAt: ts,
    updatedAt: ts,
  };
}

export function listConversations(
  opts: { limit?: number; characterId?: string } = {},
): Conversation[] {
  const limit = Math.max(1, Math.min(opts.limit ?? 50, 200));
  const rows = opts.characterId
    ? (getDb()
        .prepare(
          `SELECT * FROM conversations WHERE character_id = ? ORDER BY updated_at DESC LIMIT ?`,
        )
        .all(opts.characterId, limit) as ConversationRow[])
    : (getDb()
        .prepare(`SELECT * FROM conversations ORDER BY updated_at DESC LIMIT ?`)
        .all(limit) as ConversationRow[]);
  return rows.map(rowToConversation);
}

export function getConversation(id: string): Conversation | undefined {
  const row = getDb()
    .prepare(`SELECT * FROM conversations WHERE id = ?`)
    .get(id) as ConversationRow | undefined;
  return row ? rowToConversation(row) : undefined;
}

function touchConversation(id: string): void {
  getDb().prepare(`UPDATE conversations SET updated_at = ? WHERE id = ?`).run(now(), id);
}

// ── Messages ──────────────────────────────────────────────────

export function appendMessage(params: {
  conversationId: string;
  role: MessageRole;
  content: string;
  speaker?: string | null;
}): Message {
  const id = uuid();
  const ts = now();
  getDb()
    .prepare(
      `INSERT INTO messages (id, conversation_id, role, speaker, content, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
    )
    .run(
      id,
      params.conversationId,
      params.role,
      params.speaker ?? null,
      params.content,
      ts,
    );
  touchConversation(params.conversationId);
  return {
    id,
    conversationId: params.conversationId,
    role: params.role,
    speaker: params.speaker ?? null,
    content: params.content,
    createdAt: ts,
  };
}

export function listMessages(conversationId: string): Message[] {
  const rows = getDb()
    .prepare(
      `SELECT * FROM messages WHERE conversation_id = ? ORDER BY created_at ASC, id ASC`,
    )
    .all(conversationId) as MessageRow[];
  return rows.map(rowToMessage);
}

// ── Row mappers ───────────────────────────────────────────────

interface ConversationRow {
  id: string;
  type: string;
  character_id: string | null;
  title: string | null;
  created_at: string;
  updated_at: string;
}

function rowToConversation(r: ConversationRow): Conversation {
  return {
    id: r.id,
    type: r.type as ConversationType,
    characterId: r.character_id,
    title: r.title,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

interface MessageRow {
  id: string;
  conversation_id: string;
  role: string;
  speaker: string | null;
  content: string;
  created_at: string;
}

function rowToMessage(r: MessageRow): Message {
  return {
    id: r.id,
    conversationId: r.conversation_id,
    role: r.role as MessageRole,
    speaker: r.speaker,
    content: r.content,
    createdAt: r.created_at,
  };
}