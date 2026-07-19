import { dataServices } from "@/lib/services";
import { buildPromptEnvelope } from "./shared";

export function buildSustainabilityAdvisorPrompt(): string {
  return buildPromptEnvelope({
    task: "Analyze current energy, water, waste, and carbon metrics and recommend the single highest-impact action operations staff could take right now to improve sustainability performance.",
    context: {
      energy: dataServices.energy(),
      waste: dataServices.waste(),
      carbon: dataServices.carbon(),
    },
  });
}
