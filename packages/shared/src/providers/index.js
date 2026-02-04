import { generateLayoutWithOpenAI } from "./openai.js";

export async function generateLayout({ provider, config, imageBase64, targetFormat }) {
  switch (provider) {
    case "openai":
      return generateLayoutWithOpenAI({
        apiKey: config.openaiApiKey,
        baseUrl: config.baseUrl,
        model: config.model,
        imageBase64,
        targetFormat
      });
    default:
      throw new Error(`Unsupported provider: ${provider}`);
  }
}
