import { dataServices } from "@/lib/services";
import { sanitizeUserText } from "@/lib/ai/sanitize";
import { buildPromptEnvelope } from "./shared";
import type { IncidentAnalyzerRequest } from "@/lib/ai/schemas";

export function buildIncidentAnalyzerPrompt(request: IncidentAnalyzerRequest): string {
  const incidents = dataServices.incidents();
  const focused = request.incidentId
    ? incidents.filter((incident) => incident.id === request.incidentId)
    : incidents;

  return buildPromptEnvelope({
    task: "Analyze the open incidents below and produce a prioritized assessment: which incident poses the greatest operational risk right now, why, and what response actions should be taken immediately.",
    context: { incidents: focused.length > 0 ? focused : incidents },
    sanitizedUserInput: request.incidentId
      ? `focus incident id: ${sanitizeUserText(request.incidentId, { maxLength: 80 })}`
      : undefined,
  });
}
