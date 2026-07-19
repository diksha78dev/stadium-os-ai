import type { Metadata } from "next";
import { Siren, Users2, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { MetricCard } from "@/components/shared/MetricCard";
import { DataCard } from "@/components/shared/DataCard";
import { AIInsightCard } from "@/components/shared/AIInsightCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { dataServices } from "@/lib/services";
import { formatRelativeTime } from "@/lib/utils/format";
import type { Volunteer } from "@/types/domain";

export const metadata: Metadata = { title: "Emergency Center" };

const volunteerStatusStyle: Record<Volunteer["status"], string> = {
  available: "text-success-600 dark:text-success-500",
  deployed: "text-primary",
  "on-break": "text-muted-foreground",
};

export default function EmergencyCenterPage() {
  const incidents = dataServices.incidents();
  const volunteers = dataServices.volunteers();
  const analysis = dataServices.sampleIncidentAnalysis();
  const volunteerPlan = dataServices.sampleVolunteerPlan();

  const openIncidents = incidents.filter((i) => i.status !== "resolved");
  const criticalOrHigh = incidents.filter(
    (i) => i.riskLevel === "critical" || i.riskLevel === "high",
  );
  const deployedVolunteers = volunteers.filter((v) => v.status === "deployed");

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Emergency Center"
        description="Live incidents, volunteer deployment, and AI-assisted response guidance"
        icon={Siren}
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Open Incidents"
          value={String(openIncidents.length)}
          trendTone={openIncidents.length > 0 ? "negative" : "positive"}
        />
        <MetricCard
          label="High / Critical Risk"
          value={String(criticalOrHigh.length)}
          trendTone={criticalOrHigh.length > 0 ? "negative" : "positive"}
        />
        <MetricCard
          label="Volunteers Deployed"
          value={`${deployedVolunteers.length}/${volunteers.length}`}
          icon={Users2}
        />
        <MetricCard label="Response Readiness" value="Nominal" icon={ShieldCheck} trendTone="positive" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <AIInsightCard insight={analysis[0]!} />
        <AIInsightCard insight={volunteerPlan[0]!} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <DataCard title="Active Incidents" icon={Siren}>
          <ul className="space-y-3">
            {incidents.map((incident) => (
              <li key={incident.id} className="rounded-lg border border-border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium capitalize text-foreground">
                      {incident.category.replace("-", " ")} &middot; {incident.zone}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {incident.description}
                    </p>
                  </div>
                  <StatusBadge level={incident.riskLevel} />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="capitalize">{incident.status}</span>
                  <time dateTime={incident.timestamp}>{formatRelativeTime(incident.timestamp)}</time>
                </div>
              </li>
            ))}
          </ul>
        </DataCard>

        <DataCard title="Volunteer Deployment" icon={Users2}>
          <ul className="space-y-3">
            {volunteers.map((v) => (
              <li key={v.id} className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{v.name}</p>
                  <p className="text-xs capitalize text-muted-foreground">
                    {v.role.replace("-", " ")} &middot; {v.assignedZone}
                  </p>
                </div>
                <span className={`text-xs font-medium capitalize ${volunteerStatusStyle[v.status]}`}>
                  {v.status.replace("-", " ")}
                </span>
              </li>
            ))}
          </ul>
        </DataCard>
      </div>
    </div>
  );
}
