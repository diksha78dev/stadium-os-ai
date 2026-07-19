import { GoogleGenerativeAI } from "@google/generative-ai";
import { aiModelOutputArraySchema, type AIModelOutput } from "./schemas";

/**
 * Server-only. This module reads process.env.GEMINI_API_KEY directly and
 * is only ever imported from lib/ai/service.ts, which is only ever
 * imported from app/api/ai/*\/route.ts files. It must never be imported
 * from a "use client" component — doing so would attempt to bundle the
 * key into client JS and fail at build time since the env var is
 * unprefixed (no NEXT_PUBLIC_), but the import boundary is the real
 * safeguard: keep it that way.
 */

const MODEL_NAME = process.env.GEMINI_MODEL ?? "gemini-1.5-flash";

let cachedClient: GoogleGenerativeAI | null = null;

function getClient(): GoogleGenerativeAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  if (!cachedClient) {
    cachedClient = new GoogleGenerativeAI(apiKey);
  }
  return cachedClient;
}

export class AIGenerationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AIGenerationError";
  }
}

/** True when GEMINI_API_KEY is configured — routes use this only for response metadata, never to change validation behavior. */
export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}

/**
 * Sends a fully-built prompt to Gemini and validates the response against
 * the shared structured-output schema. Throws AIGenerationError on any
 * failure (missing key, network error, invalid JSON, schema mismatch) —
 * callers never see a raw Gemini SDK error, and never render an
 * unvalidated response.
 */
export async function generateFromGemini(prompt: string): Promise<AIModelOutput[]> {
  const client = getClient();
  if (!client) {
    throw new AIGenerationError("GEMINI_API_KEY is not configured for this environment.");
  }

  let text: string;
  try {
    const model = client.getGenerativeModel({
      model: MODEL_NAME,
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.4,
        maxOutputTokens: 1024,
      },
    });
    const result = await model.generateContent(prompt);
    text = result.response.text();
  } catch (err) {
    throw new AIGenerationError(
      err instanceof Error ? `Gemini request failed: ${err.message}` : "Gemini request failed.",
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new AIGenerationError("Gemini returned a response that was not valid JSON.");
  }

  const validated = aiModelOutputArraySchema.safeParse(parsed);
  if (!validated.success) {
    throw new AIGenerationError(
      `Gemini output failed schema validation: ${validated.error.issues.map((i) => i.message).join("; ")}`,
    );
  }

  return validated.data;
}
