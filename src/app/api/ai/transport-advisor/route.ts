import { runAIModule } from "@/lib/ai/service";
import { respondFromAIModule, respondValidationError } from "@/lib/ai/respond";
import { buildTransportAdvisorPrompt } from "@/lib/ai/prompts/transportAdvisor";
import { transportAdvisorRequestSchema } from "@/lib/ai/schemas";
import { toModelOutputs } from "@/lib/ai/adapters";
import { dataServices } from "@/lib/services";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const parsed = transportAdvisorRequestSchema.safeParse(body);
  if (!parsed.success) {
    return respondValidationError(parsed.error.issues.map((i) => i.message).join("; "));
  }

  const result = await runAIModule({
    module: "transport-advisor",
    request,
    cachePayload: parsed.data,
    buildPrompt: () => buildTransportAdvisorPrompt(parsed.data),
    fallback: () => toModelOutputs(dataServices.sampleTransportAdvisor()),
  });

  return respondFromAIModule(result);
}
