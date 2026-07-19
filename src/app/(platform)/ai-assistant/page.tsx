import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { AIModulePanel } from "@/components/features/ai-assistant/AIModulePanel";
import { RouteOptimizerModule } from "@/components/features/ai-assistant/RouteOptimizerModule";
import { IncidentAnalyzerModule } from "@/components/features/ai-assistant/IncidentAnalyzerModule";
import { TransportAdvisorModule } from "@/components/features/ai-assistant/TransportAdvisorModule";
import { MultilingualAssistantModule } from "@/components/features/ai-assistant/MultilingualAssistantModule";

export const metadata: Metadata = { title: "AI Assistant" };

export default function AIAssistantPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="AI Assistant"
        description="Seven structured AI modules — each returns a reasoned, confidence-scored recommendation, not a chat reply"
        icon={Sparkles}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <AIModulePanel
          title="Operational Brief"
          icon="layout-dashboard"
          description="Synthesizes crowd, transport, and weather into the top operational finding right now."
          endpoint="/api/ai/brief"
          payload={{}}
        />

        <AIModulePanel
          title="Volunteer Planner"
          icon="users-2"
          description="Recommends volunteer redeployment based on current crowd density."
          endpoint="/api/ai/volunteer-planner"
          payload={{}}
        />

        <AIModulePanel
          title="Sustainability Advisor"
          icon="leaf"
          description="Recommends the highest-impact sustainability action right now."
          endpoint="/api/ai/sustainability-advisor"
          payload={{}}
        />

        <IncidentAnalyzerModule />
        <RouteOptimizerModule />
        <TransportAdvisorModule />
      </div>

      <MultilingualAssistantModule />
    </div>
  );
}
