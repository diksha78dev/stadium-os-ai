import type { Metadata } from "next";
import { Bus, Train, Car, PersonStanding, ParkingSquare } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { MetricCard } from "@/components/shared/MetricCard";
import { DataCard } from "@/components/shared/DataCard";
import { AIInsightCard } from "@/components/shared/AIInsightCard";
import { OperationalStatusBadge } from "@/components/shared/StatusBadge";
import { dataServices } from "@/lib/services";
import { formatPercent } from "@/lib/utils/format";
import type { TransportMode } from "@/types/domain";

export const metadata: Metadata = { title: "Transportation" };

const modeIcon: Record<TransportMode, typeof Bus> = {
  metro: Train,
  bus: Bus,
  rideshare: Car,
  walking: PersonStanding,
  parking: ParkingSquare,
};

export default function TransportationPage() {
  const transport = dataServices.transport();
  const advisory = dataServices.sampleTransportAdvisor();

  const onTimeCount = transport.filter((t) => t.status === "on-time").length;
  const avgCapacity = Math.round(
    transport.reduce((s, t) => s + t.capacityPercent, 0) / transport.length,
  );
  const fastestEta = Math.min(...transport.map((t) => t.etaMinutes));

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Transportation"
        description="Metro, bus, rideshare, walking, and parking — live status and AI recommendations"
        icon={Bus}
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard label="On-Time Services" value={`${onTimeCount}/${transport.length}`} />
        <MetricCard label="Avg. Capacity" value={formatPercent(avgCapacity)} />
        <MetricCard label="Fastest ETA" value={`${fastestEta} min`} />
        <MetricCard
          label="Delays / Disruptions"
          value={String(transport.filter((t) => t.status !== "on-time").length)}
          trendTone={transport.some((t) => t.status === "disrupted") ? "negative" : "neutral"}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <DataCard title="Live Transport Status" className="lg:col-span-2">
          <ul className="space-y-3">
            {transport.map((t) => {
              const Icon = modeIcon[t.mode];
              return (
                <li
                  key={t.id}
                  className="flex items-center gap-4 rounded-lg border border-border p-4"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground">{t.label}</p>
                    <p className="text-xs text-muted-foreground">
                      ETA {t.etaMinutes} min &middot; {formatPercent(t.capacityPercent)} capacity
                    </p>
                    <div className="mt-1.5 h-1.5 w-full max-w-[200px] overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${t.capacityPercent}%` }}
                      />
                    </div>
                  </div>
                  <OperationalStatusBadge status={t.status} />
                </li>
              );
            })}
          </ul>
        </DataCard>

        <AIInsightCard insight={advisory[0]!} />
      </div>
    </div>
  );
}
