/**
 * AI / LLM API wrappers. Each getter throws a clear error if its key is
 * missing, naming exactly what to add to .env.local — rather than the
 * app calling an undefined client and crashing deep in a request.
 *
 * NOTE: Install the SDK you actually need before using a given getter —
 * only `zod` and no AI SDKs ship by default, to keep this template lean.
 * e.g. `npm install @anthropic-ai/sdk` for Claude, `npm install openai`
 * for OpenAI/DeepSeek-compatible endpoints, `npm install @google/genai`
 * for Gemini.
 */
import { env, requireEnv } from "@/config/env";

/** Anthropic (Claude). Requires `npm install @anthropic-ai/sdk`. */
export async function getAnthropicClient() {
  requireEnv(["ANTHROPIC_API_KEY"]);
  // @ts-expect-error - optional peer dependency; run `npm install @anthropic-ai/sdk` to use this.
  const { default: Anthropic } = await import("@anthropic-ai/sdk");
  return new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
}

/** OpenAI. Requires `npm install openai`. */
export async function getOpenAIClient() {
  requireEnv(["OPENAI_API_KEY"]);
  // @ts-expect-error - optional peer dependency; run `npm install openai` to use this.
  const { default: OpenAI } = await import("openai");
  return new OpenAI({ apiKey: env.OPENAI_API_KEY });
}

/** DeepSeek — OpenAI-compatible API surface. Requires `npm install openai`. */
export async function getDeepSeekClient() {
  requireEnv(["DEEPSEEK_API_KEY"]);
  // @ts-expect-error - optional peer dependency; run `npm install openai` to use this.
  const { default: OpenAI } = await import("openai");
  return new OpenAI({
    apiKey: env.DEEPSEEK_API_KEY,
    baseURL: "https://api.deepseek.com",
  });
}

/** Google Gemini. Requires `npm install @google/genai`. */
export async function getGeminiClient() {
  requireEnv(["GEMINI_API_KEY"]);
  // @ts-expect-error - optional peer dependency; run `npm install @google/genai` to use this.
  const { GoogleGenAI } = await import("@google/genai");
  return new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
}
