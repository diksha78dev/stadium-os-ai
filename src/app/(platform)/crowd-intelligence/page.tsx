import type { Metadata } from "next";
import { Users, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { MetricCard } from "@/components/shared/MetricCard";
import { DataCard } from "@/components/shared/DataCard";
import { AIInsightCard } from "@/components/shared/AIInsightCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { CrowdDensityChart } from "@/components/features/crowd/CrowdDensityChart";
import { dataServices } from "@/lib/services";
import { formatPercent, formatNumber } from "@/lib/utils/format";

export const metadata: Metadata = { title: "Crowd Intelligence" };

const trendIcon = { rising: TrendingUp, falling: TrendingDown, stable: Minus };

export default function CrowdIntelligencePage() {
  const zones = dataServices.crowd();
  const prediction = dataServices.sampleCrowdPrediction();

  const avgDensity = Math.round(zones.reduce((s, z) => s + z.densityPercent, 0) / zones.length);
  const totalFlow = zones.reduce((s, z) => s + z.flowRate, 0);
  const highestZone = [...zones].sort((a, b) => b.densityPercent - a.densityPercent)[0]!;
  const risingZones = zones.filter((z) => z.trend === "rising").length;

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Crowd Intelligence"
        description="Zone-level density, flow, and AI-generated congestion predictions"
        icon={Users}
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard label="Avg. Density" value={formatPercent(avgDensity)} icon={Users} />
        <MetricCard
          label="Highest Density Zone"
          value={highestZone.zone}
          trendLabel={formatPercent(highestZone.densityPercent)}
          trendTone={highestZone.densityPercent >= 70 ? "negative" : "neutral"}
        />
        <MetricCard label="Total Flow Rate" value={`${formatNumber(totalFlow)}/min`} />
        <MetricCard
          label="Zones Trending Up"
          value={String(risingZones)}
          trendTone={risingZones > 2 ? "negative" : "neutral"}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <DataCard title="Density by Zone" className="lg:col-span-2">
          <CrowdDensityChart data={zones} />
        </DataCard>
        <AIInsightCard insight={prediction[0]!} />
      </div>

      <DataCard title="Zone Detail" ariaLabel="Detailed crowd metrics per zone">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {zones.map((zone) => {
            const TrendIcon = trendIcon[zone.trend];
            return (
              <div
                key={zone.id}
                className="rounded-lg border border-border p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-foreground">{zone.zone}</p>
                  <StatusBadge level={zone.riskLevel} />
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <p className="text-2xl font-semibold tabular-nums">
                    {formatPercent(zone.densityPercent)}
                  </p>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <TrendIcon className="size-3.5" aria-hidden="true" />
                    {zone.trend}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${zone.densityPercent}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {formatNumber(zone.flowRate)} people/min
                </p>
              </div>
            );
          })}
        </div>
      </DataCard>
    </div>
  );
}
