import { buildVisionPrompt } from "../prompt.js";
import { validateLayoutDocument } from "../schema.js";

function ensureOk(response, bodyText) {
  if (!response.ok) {
    const message = bodyText || response.statusText;
    throw new Error(`OpenAI request failed: ${response.status} ${message}`);
  }
}

export async function generateLayoutWithOpenAI({
  apiKey,
  baseUrl,
  model,
  imageBase64,
  targetFormat
}) {
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is required for OpenAI provider.");
  }

  const prompt = buildVisionPrompt({ targetFormat });

  const response = await fetch(`${baseUrl}/responses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      input: [
        {
          role: "user",
          content: [
            ...prompt[1].content,
            {
              type: "input_image",
              image_url: `data:image/png;base64,${imageBase64}`
            }
          ]
        }
      ],
      response_format: { type: "json_object" }
    })
  });

  const bodyText = await response.text();
  ensureOk(response, bodyText);

  let payload;
  try {
    payload = JSON.parse(bodyText);
  } catch (error) {
    throw new Error("OpenAI returned non-JSON content.");
  }

  const outputText = payload.output?.[0]?.content?.[0]?.text;
  if (!outputText) {
    throw new Error("OpenAI response is missing output text.");
  }

  let layout;
  try {
    layout = JSON.parse(outputText);
  } catch (error) {
    throw new Error("OpenAI output text is not valid JSON.");
  }

  const validation = validateLayoutDocument(layout);
  if (!validation.ok) {
    throw new Error(`Layout validation failed: ${validation.error}`);
  }

  return layout;
}
