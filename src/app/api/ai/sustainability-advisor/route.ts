import { runAIModule } from "@/lib/ai/service";
import { respondFromAIModule } from "@/lib/ai/respond";
import { buildSustainabilityAdvisorPrompt } from "@/lib/ai/prompts/sustainabilityAdvisor";
import { toModelOutputs } from "@/lib/ai/adapters";
import { dataServices } from "@/lib/services";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const result = await runAIModule({
    module: "sustainability-advisor",
    request,
    cachePayload: {},
    buildPrompt: buildSustainabilityAdvisorPrompt,
    fallback: () => toModelOutputs(dataServices.sampleSustainabilityAdvisor()),
  });

  return respondFromAIModule(result);
}
