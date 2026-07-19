import { runAIModule } from "@/lib/ai/service";
import { respondFromAIModule, respondValidationError } from "@/lib/ai/respond";
import { buildIncidentAnalyzerPrompt } from "@/lib/ai/prompts/incidentAnalyzer";
import { incidentAnalyzerRequestSchema } from "@/lib/ai/schemas";
import { toModelOutputs } from "@/lib/ai/adapters";
import { dataServices } from "@/lib/services";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const parsed = incidentAnalyzerRequestSchema.safeParse(body);
  if (!parsed.success) {
    return respondValidationError(parsed.error.issues.map((i) => i.message).join("; "));
  }

  const result = await runAIModule({
    module: "incident-analyzer",
    request,
    cachePayload: parsed.data,
    buildPrompt: () => buildIncidentAnalyzerPrompt(parsed.data),
    fallback: () => toModelOutputs(dataServices.sampleIncidentAnalysis()),
  });

  return respondFromAIModule(result);
}
