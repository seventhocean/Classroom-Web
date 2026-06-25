/**
 * LLM 路由 — 三家 provider 统一 API
 *
 * Provider 切换：LLM_PROVIDER 环境变量（"glm" | "deepseek" | "anthropic"）
 *
 * - GLM:      OpenAI 兼容协议（z.ai），用 openai SDK
 * - DeepSeek: OpenAI 兼容协议，用 openai SDK
 * - Anthropic: 留接口但 v0.1 不调（M1+ 启用 Sonnet 4.5）
 *
 * 统一对外接口：
 *   callLLM({ system, messages })        -> Promise<string>
 *   streamLLM({ system, messages })      -> AsyncIterable<string>
 */

import OpenAI from "openai";

export type LLMRole = "user" | "assistant" | "system";

export interface LLMMessage {
  role: LLMRole;
  content: string;
}

export interface LLMCallParams {
  messages: LLMMessage[];
  /** 系统提示。如有，会作为第一条 system message 插入 */
  system?: string;
  temperature?: number;
  maxTokens?: number;
  /** 覆盖默认 provider 名，方便 1vN 圆桌里逐发言切不同模型 */
  provider?: "glm" | "deepseek" | "anthropic";
}

export interface LLMProvider {
  name: string;
  call(params: LLMCallParams): Promise<string>;
  callStream(params: LLMCallParams): AsyncIterable<string>;
}

interface OpenAICompatConfig {
  apiKey: string;
  baseURL: string;
  model: string;
}

function env(name: string): string | undefined {
  const v = process.env[name];
  return v && v.trim() ? v.trim() : undefined;
}

function readGLMConfig(): OpenAICompatConfig | null {
  const apiKey = env("GLM_API_KEY");
  if (!apiKey) return null;
  return {
    apiKey,
    baseURL: env("GLM_BASE_URL") ?? "https://api.z.ai/api/paas/v4",
    model: env("GLM_MODEL") ?? "glm-4.6",
  };
}

function readDeepSeekConfig(): OpenAICompatConfig | null {
  const apiKey = env("DEEPSEEK_API_KEY");
  if (!apiKey) return null;
  return {
    apiKey,
    baseURL: env("DEEPSEEK_BASE_URL") ?? "https://api.deepseek.com",
    model: env("DEEPSEEK_MODEL") ?? "deepseek-chat",
  };
}

function makeOpenAICompatProvider(
  name: string,
  cfg: OpenAICompatConfig,
): LLMProvider {
  const client = new OpenAI({ apiKey: cfg.apiKey, baseURL: cfg.baseURL });
  const buildMessages = (params: LLMCallParams): LLMMessage[] => {
    const out: LLMMessage[] = [];
    if (params.system) out.push({ role: "system", content: params.system });
    for (const m of params.messages) {
      // 嵌入在 messages 里的 system 不重复追加（top-level 已加）
      if (m.role === "system" && params.system) continue;
      out.push(m);
    }
    return out;
  };
  return {
    name,
    async call(params) {
      const res = await client.chat.completions.create({
        model: cfg.model,
        messages: buildMessages(params),
        temperature: params.temperature ?? 0.7,
        max_tokens: params.maxTokens ?? 2048,
      });
      return res.choices[0]?.message?.content ?? "";
    },
    async *callStream(params) {
      const stream = await client.chat.completions.create({
        model: cfg.model,
        messages: buildMessages(params),
        temperature: params.temperature ?? 0.7,
        max_tokens: params.maxTokens ?? 2048,
        stream: true,
      });
      for await (const chunk of stream) {
        const delta = chunk.choices[0]?.delta?.content;
        if (delta) yield delta;
      }
    },
  };
}

function makeAnthropicProvider(): LLMProvider {
  // 占位：v0.1 不调用 Anthropic；M1+ 接入 Sonnet 4.5 时实装
  return {
    name: "anthropic",
    async call() {
      throw new Error("Anthropic provider 未实现 — M0 阶段不调用。改用 LLM_PROVIDER=glm 或 deepseek");
    },
    async *callStream() {
      throw new Error("Anthropic provider 未实现 — M0 阶段不调用。改用 LLM_PROVIDER=glm 或 deepseek");
    },
  };
}

function getProvider(name?: string): LLMProvider {
  const which = (name ?? env("LLM_PROVIDER") ?? "glm").toLowerCase();
  switch (which) {
    case "glm": {
      const cfg = readGLMConfig();
      if (!cfg) throw new Error("LLM_PROVIDER=glm 但 GLM_API_KEY 未设置");
      return makeOpenAICompatProvider("glm", cfg);
    }
    case "deepseek": {
      const cfg = readDeepSeekConfig();
      if (!cfg) throw new Error("LLM_PROVIDER=deepseek 但 DEEPSEEK_API_KEY 未设置");
      return makeOpenAICompatProvider("deepseek", cfg);
    }
    case "anthropic":
      return makeAnthropicProvider();
    default:
      throw new Error(`未知 LLM_PROVIDER: ${which}`);
  }
}

export async function callLLM(params: LLMCallParams): Promise<string> {
  return getProvider(params.provider).call(params);
}

export async function* streamLLM(params: LLMCallParams): AsyncIterable<string> {
  yield* getProvider(params.provider).callStream(params);
}