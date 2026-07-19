import { dataServices } from "@/lib/services";
import { sanitizeUserText } from "@/lib/ai/sanitize";
import { buildPromptEnvelope } from "./shared";
import type { RouteOptimizerRequest } from "@/lib/ai/schemas";

export function buildRouteOptimizerPrompt(request: RouteOptimizerRequest): string {
  const origin = sanitizeUserText(request.origin, { maxLength: 80 });
  const destination = sanitizeUserText(request.destination, { maxLength: 80 });

  return buildPromptEnvelope({
    task: `Recommend the fastest safe route from the origin to the destination, using current zone density and facility data. ${
      request.accessibilityNeeded ? "The route MUST be wheelchair accessible end-to-end." : ""
    }`,
    context: {
      facilities: dataServices.facilities(),
      crowd: dataServices.crowd(),
      accessibilityNeeded: request.accessibilityNeeded,
    },
    sanitizedUserInput: `origin: ${origin}; destination: ${destination}`,
  });
}
