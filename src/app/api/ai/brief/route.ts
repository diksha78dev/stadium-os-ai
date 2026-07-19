import { runAIModule } from "@/lib/ai/service";
import { respondFromAIModule } from "@/lib/ai/respond";
import { buildOperationalBriefPrompt } from "@/lib/ai/prompts/operationalBrief";
import { toModelOutputs } from "@/lib/ai/adapters";
import { dataServices } from "@/lib/services";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const result = await runAIModule({
    module: "operational-brief",
    request,
    cachePayload: {},
    buildPrompt: buildOperationalBriefPrompt,
    fallback: () => toModelOutputs(dataServices.sampleOperationalBrief()),
  });

  return respondFromAIModule(result);
}
