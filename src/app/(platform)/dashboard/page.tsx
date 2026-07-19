import type { Metadata } from "next";
import { Users, Bus, Siren, Leaf, Clock } from "lucide-react";
import { MetricCard } from "@/components/shared/MetricCard";
import { DataCard } from "@/components/shared/DataCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { AIInsightCard } from "@/components/shared/AIInsightCard";
import { StatusBadge, OperationalStatusBadge } from "@/components/shared/StatusBadge";
import { dataServices } from "@/lib/services";
import { formatPercent } from "@/lib/utils/format";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  const crowd = dataServices.crowd();
  const transport = dataServices.transport();
  const timeline = dataServices.matchTimeline();
  const brief = dataServices.sampleOperationalBrief();

  const avgDensity = Math.round(
    crowd.reduce((sum, z) => sum + z.densityPercent, 0) / crowd.length,
  );
  const highRiskZones = crowd.filter((z) => z.riskLevel === "high" || z.riskLevel === "critical");

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Mission Control"
        description="Live operational overview across all stadium systems"
      />

      {/* Top-line metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Avg. Crowd Density"
          value={formatPercent(avgDensity)}
          icon={Users}
          trend="up"
          trendLabel="+6% vs. 15 min ago"
          trendTone={avgDensity >= 70 ? "negative" : "neutral"}
        />
        <MetricCard
          label="Zones at Risk"
          value={String(highRiskZones.length)}
          icon={Siren}
          trendLabel={highRiskZones.length > 0 ? highRiskZones[0]!.zone : "None currently"}
          trendTone={highRiskZones.length > 0 ? "negative" : "positive"}
        />
        <MetricCard
          label="Transit On-Time"
          value={`${transport.filter((t) => t.status === "on-time").length}/${transport.length}`}
          icon={Bus}
          trendLabel="1 delay reported"
          trendTone="neutral"
        />
        <MetricCard
          label="Waste Diversion"
          value="68%"
          icon={Leaf}
          trend="up"
          trendLabel="+3% vs. last match"
          trendTone="positive"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* AI Operational Brief */}
        <div className="lg:col-span-2">
          <AIInsightCard insight={brief[0]!} />
        </div>

        {/* Match timeline */}
        <DataCard title="Match Timeline" icon={Clock}>
          <ol className="space-y-3">
            {timeline.map((event) => (
              <li key={event.id} className="flex items-center gap-3">
                <span
                  className={`size-2 shrink-0 rounded-full ${
                    event.status === "completed"
                      ? "bg-success-500"
                      : event.status === "in-progress"
                        ? "bg-primary"
                        : "bg-border"
                  }`}
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{event.label}</p>
                  <time className="text-xs text-muted-foreground" dateTime={event.scheduledAt}>
                    {new Date(event.scheduledAt).toLocaleTimeString(undefined, {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </time>
                </div>
              </li>
            ))}
          </ol>
        </DataCard>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Crowd Intelligence widget */}
        <DataCard title="Crowd Intelligence by Zone" icon={Users}>
          <ul className="space-y-3">
            {crowd.map((zone) => (
              <li key={zone.id} className="flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{zone.zone}</p>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${zone.densityPercent}%` }}
                    />
                  </div>
                </div>
                <StatusBadge level={zone.riskLevel} />
              </li>
            ))}
          </ul>
        </DataCard>

        {/* Transportation Status widget */}
        <DataCard title="Transportation Status" icon={Bus}>
          <ul className="space-y-3">
            {transport.map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{t.label}</p>
                  <p className="text-xs text-muted-foreground">
                    ETA {t.etaMinutes} min &middot; {formatPercent(t.capacityPercent)} capacity
                  </p>
                </div>
                <OperationalStatusBadge status={t.status} />
              </li>
            ))}
          </ul>
        </DataCard>
      </div>
    </div>
  );
}
