import { dataServices } from "@/lib/services";
import { buildPromptEnvelope } from "./shared";

export function buildVolunteerPlannerPrompt(): string {
  return buildPromptEnvelope({
    task: "Given current crowd density by zone and the current volunteer roster (roles, assigned zones, availability), recommend whether any volunteers should be redeployed to better match coverage to risk right now.",
    context: {
      crowd: dataServices.crowd(),
      volunteers: dataServices.volunteers(),
    },
  });
}
