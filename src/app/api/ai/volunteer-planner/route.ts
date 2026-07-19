import { runAIModule } from "@/lib/ai/service";
import { respondFromAIModule } from "@/lib/ai/respond";
import { buildVolunteerPlannerPrompt } from "@/lib/ai/prompts/volunteerPlanner";
import { toModelOutputs } from "@/lib/ai/adapters";
import { dataServices } from "@/lib/services";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const result = await runAIModule({
    module: "volunteer-planner",
    request,
    cachePayload: {},
    buildPrompt: buildVolunteerPlannerPrompt,
    fallback: () => toModelOutputs(dataServices.sampleVolunteerPlan()),
  });

  return respondFromAIModule(result);
}
