import { sanitizeUserText, sanitizeUserTextArray } from "@/lib/ai/sanitize";
import { buildPromptEnvelope } from "./shared";
import type { TranslateRequest } from "@/lib/ai/schemas";

export function buildTranslatePrompt(request: TranslateRequest): string {
  const announcement = sanitizeUserText(request.announcement, { maxLength: 500 });
  const languages = sanitizeUserTextArray(request.targetLanguages, { maxLength: 40 });

  return buildPromptEnvelope({
    task: `Translate the stadium announcement in <user_input> into each of these languages: ${languages.join(
      ", ",
    )}. Produce exactly one insight object. Its "recommendedActions" array must contain one entry per language, each formatted as "<Language>: <translation>". The "reasoningSummary" should briefly note any tone or cultural-adaptation choices made.`,
    context: { targetLanguages: languages },
    sanitizedUserInput: announcement,
  });
}
