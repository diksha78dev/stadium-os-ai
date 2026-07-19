import { dataServices } from "@/lib/services";
import { buildPromptEnvelope } from "./shared";

export function buildOperationalBriefPrompt(): string {
  return buildPromptEnvelope({
    task: "Generate an executive operational brief for stadium leadership, synthesizing crowd density, transportation status, and weather into the single most important finding and its recommended response right now.",
    context: {
      crowd: dataServices.crowd(),
      transport: dataServices.transport(),
      weather: dataServices.weather(),
    },
  });
}
