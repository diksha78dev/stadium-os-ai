import { runAIModule } from "@/lib/ai/service";
import { respondFromAIModule, respondValidationError } from "@/lib/ai/respond";
import { buildRouteOptimizerPrompt } from "@/lib/ai/prompts/routeOptimizer";
import { routeOptimizerRequestSchema } from "@/lib/ai/schemas";
import { toModelOutputs } from "@/lib/ai/adapters";
import { dataServices } from "@/lib/services";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = routeOptimizerRequestSchema.safeParse(body);
  if (!parsed.success) {
    return respondValidationError(parsed.error.issues.map((i) => i.message).join("; "));
  }

  const result = await runAIModule({
    module: "route-optimizer",
    request,
    cachePayload: parsed.data,
    buildPrompt: () => buildRouteOptimizerPrompt(parsed.data),
    fallback: () => toModelOutputs(dataServices.sampleRouteOptimizer()),
  });

  return respondFromAIModule(result);
}
