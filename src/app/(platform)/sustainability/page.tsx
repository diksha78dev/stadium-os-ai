import type { Metadata } from "next";
import { Leaf, Droplets, Zap, Sun } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { MetricCard } from "@/components/shared/MetricCard";
import { DataCard } from "@/components/shared/DataCard";
import { AIInsightCard } from "@/components/shared/AIInsightCard";
import { WasteBreakdownChart } from "@/components/features/sustainability/WasteBreakdownChart";
import { dataServices } from "@/lib/services";
import { formatNumber, formatPercent } from "@/lib/utils/format";

export const metadata: Metadata = { title: "Sustainability" };

export default function SustainabilityPage() {
  const energy = dataServices.energy();
  const waste = dataServices.waste();
  const carbon = dataServices.carbon();
  const advisory = dataServices.sampleSustainabilityAdvisor();

  const electricity = energy.find((e) => e.category === "electricity")!;
  const water = energy.find((e) => e.category === "water")!;
  const solar = energy.find((e) => e.category === "solar-generation")!;
  const diversionRate = waste[0]!.diversionRatePercent;
  const offsetPercent = Math.round((carbon.offsetKgCo2e / carbon.emissionsKgCo2e) * 100);

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Sustainability"
        description="Energy, water, carbon, and waste — with AI-generated reduction recommendations"
        icon={Leaf}
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Electricity Use"
          value={`${formatNumber(electricity.valueKwhOrLiters)} kWh`}
          icon={Zap}
          trend={electricity.changePercent < 0 ? "down" : "up"}
          trendLabel={`${electricity.changePercent > 0 ? "+" : ""}${electricity.changePercent}% vs. baseline`}
          trendTone={electricity.changePercent < 0 ? "positive" : "negative"}
        />
        <MetricCard
          label="Water Use"
          value={`${formatNumber(water.valueKwhOrLiters)} L`}
          icon={Droplets}
          trend={water.changePercent < 0 ? "down" : "up"}
          trendLabel={`${water.changePercent}% vs. baseline`}
          trendTone={water.changePercent < 0 ? "positive" : "negative"}
        />
        <MetricCard
          label="Solar Generation"
          value={`${formatNumber(solar.valueKwhOrLiters)} kWh`}
          icon={Sun}
          trend="up"
          trendLabel={`+${solar.changePercent}% vs. baseline`}
          trendTone="positive"
        />
        <MetricCard
          label="Carbon Offset"
          value={formatPercent(offsetPercent)}
          icon={Leaf}
          trendLabel={`${formatNumber(carbon.offsetKgCo2e)} of ${formatNumber(carbon.emissionsKgCo2e)} kg CO2e`}
          trendTone="neutral"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <DataCard title="Waste Breakdown" className="lg:col-span-1">
          <WasteBreakdownChart data={waste} />
          <p className="mt-2 text-center text-xs text-muted-foreground">
            {formatPercent(diversionRate)} diversion rate from landfill
          </p>
        </DataCard>

        <DataCard title="Waste by Category" className="lg:col-span-1">
          <ul className="space-y-3">
            {waste.map((w) => (
              <li key={w.id} className="flex items-center justify-between">
                <span className="text-sm capitalize text-foreground">{w.category}</span>
                <span className="text-sm font-medium tabular-nums text-foreground">
                  {formatNumber(w.kilograms)} kg
                </span>
              </li>
            ))}
          </ul>
        </DataCard>

        <AIInsightCard insight={advisory[0]!} />
      </div>
    </div>
  );
}
