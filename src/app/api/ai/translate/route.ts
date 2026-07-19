import { runAIModule } from "@/lib/ai/service";
import { respondFromAIModule, respondValidationError } from "@/lib/ai/respond";
import { buildTranslatePrompt } from "@/lib/ai/prompts/translate";
import { translateRequestSchema } from "@/lib/ai/schemas";
import { toModelOutputs } from "@/lib/ai/adapters";
import { dataServices } from "@/lib/services";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = translateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return respondValidationError(parsed.error.issues.map((i) => i.message).join("; "));
  }

  const result = await runAIModule({
    module: "multilingual-assistant",
    request,
    cachePayload: parsed.data,
    buildPrompt: () => buildTranslatePrompt(parsed.data),
    fallback: () => toModelOutputs(dataServices.sampleTranslation()),
    // Translations are user-specific text, not shared venue state — skip the cache.
    cacheTtlMs: 0,
  });

  return respondFromAIModule(result);
}
