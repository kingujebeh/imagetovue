import { layoutSchemaDescription } from "./schema.js";

export function buildVisionPrompt({ targetFormat }) {
  return [
    {
      role: "system",
      content:
        "You are a UI layout extraction engine. Return ONLY valid JSON with no extra commentary."
    },
    {
      role: "user",
      content: [
        {
          type: "text",
          text:
            `Analyze the UI image and return a JSON object matching this schema: ${JSON.stringify(
              layoutSchemaDescription
            )}. The layout should reflect visual hierarchy and spacing. Use tailwind utility classes when possible. Target output format: ${targetFormat}.`
        }
      ]
    }
  ];
}
