/**
 * lib/ai/llm.ts: the one place the site talks to a language model (Groq, OpenAI-compatible API).
 *
 * Key: GROQ_API_KEY. For convenience a Groq key (they start with "gsk_") that was pasted into the old
 * GEMINI_API_KEY variable is accepted too, so nothing breaks if the variable was never renamed.
 * Model: GROQ_MODEL, default "openai/gpt-oss-120b"; if it fails, "qwen/qwen3.8-27b" is tried next.
 * Server-side only: the key never reaches the browser. Every call has a short timeout; callers fall back to the
 * built-in guide when this returns null.
 */

export type LlmMessage = { role: "system" | "user" | "assistant"; content: string };

const ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

function apiKey(): string {
  const groq = (process.env.GROQ_API_KEY || "").trim();
  if (groq) return groq;
  const legacy = (process.env.GEMINI_API_KEY || "").trim();
  return legacy.startsWith("gsk_") ? legacy : "";
}

export const llmEnabled = () => !!apiKey();

const models = () => Array.from(new Set([process.env.GROQ_MODEL || "openai/gpt-oss-120b", "qwen/qwen3.8-27b"]));

async function call(messages: LlmMessage[], opts: { json: boolean; maxTokens: number; temperature: number; timeoutMs: number }): Promise<string | null> {
  const key = apiKey();
  if (!key) return null;
  for (const model of models()) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        signal: AbortSignal.timeout(opts.timeoutMs),
        body: JSON.stringify({
          model,
          messages,
          temperature: opts.temperature,
          max_tokens: opts.maxTokens,
          ...(opts.json ? { response_format: { type: "json_object" } } : {}),
          ...(model.startsWith("openai/") ? { reasoning_effort: "low" } : {}),
        }),
      });
      if (!res.ok) continue; // e.g. 429 (free-tier rate limit): try the next model, then the built-in guide
      const data = await res.json();
      const text = data.choices?.[0]?.message?.content;
      if (typeof text === "string" && text.trim()) return text.trim();
    } catch (e) {
      if (e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError")) return null; // too slow: use the built-in guide
    }
  }
  return null;
}

/** A JSON object answer (the model is told the shape in the system prompt). Returns null on any failure. */
export async function llmJSON(messages: LlmMessage[], opts: { maxTokens?: number; timeoutMs?: number } = {}): Promise<Record<string, unknown> | null> {
  const text = await call(messages, { json: true, maxTokens: opts.maxTokens ?? 700, temperature: 0.2, timeoutMs: opts.timeoutMs ?? 9000 });
  if (!text) return null;
  try {
    const j = JSON.parse(text);
    return j && typeof j === "object" ? (j as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** A plain-text answer. Returns null on any failure. */
export const llmText = (messages: LlmMessage[], opts: { maxTokens?: number; timeoutMs?: number } = {}) =>
  call(messages, { json: false, maxTokens: opts.maxTokens ?? 600, temperature: 0.2, timeoutMs: opts.timeoutMs ?? 9000 });
