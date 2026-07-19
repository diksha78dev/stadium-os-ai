import { dataServices } from "@/lib/services";
import { sanitizeUserText } from "@/lib/ai/sanitize";
import { buildPromptEnvelope } from "./shared";
import type { TransportAdvisorRequest } from "@/lib/ai/schemas";

export function buildTransportAdvisorPrompt(request: TransportAdvisorRequest): string {
  return buildPromptEnvelope({
    task: "Recommend the fastest reliable transportation mode right now given live status, ETA, and capacity across metro, bus, rideshare, and parking.",
    context: { transport: dataServices.transport() },
    sanitizedUserInput: request.preferredMode
      ? `preferred mode: ${sanitizeUserText(request.preferredMode, { maxLength: 40 })}`
      : undefined,
  });
}
