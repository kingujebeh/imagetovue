export const DEFAULT_PROVIDER = "openai";
export const DEFAULT_MODEL = "gpt-4o-mini";

export function loadRuntimeConfig(env = process.env) {
  return {
    provider: env.LLM_PROVIDER || DEFAULT_PROVIDER,
    model: env.LLM_MODEL || DEFAULT_MODEL,
    openaiApiKey: env.OPENAI_API_KEY || "",
    baseUrl: env.OPENAI_BASE_URL || "https://api.openai.com/v1"
  };
}
