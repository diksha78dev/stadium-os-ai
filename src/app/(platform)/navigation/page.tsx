import type { Metadata } from "next";
import { MapPinned } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { DataCard } from "@/components/shared/DataCard";
import { AIInsightCard } from "@/components/shared/AIInsightCard";
import { StadiumMapClient } from "@/components/features/navigation/StadiumMapClient";
import { MapLegend, facilityStyles } from "@/components/features/navigation/MapLegend";
import { dataServices } from "@/lib/services";

export const metadata: Metadata = { title: "Smart Navigation" };

const VENUE_CENTER: [number, number] = [40.7128, -74.0048];

export default function NavigationPage() {
  const facilities = dataServices.facilities();
  const routeInsight = dataServices.sampleRouteOptimizer();

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Smart Navigation"
        description="Interactive stadium map — gates, medical, food, parking, and accessible routes"
        icon={MapPinned}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <DataCard title="Venue Map" className="lg:col-span-2" contentClassName="p-0">
          <div className="h-[420px] overflow-hidden rounded-b-lg">
            <StadiumMapClient facilities={facilities} center={VENUE_CENTER} />
          </div>
          <div className="border-t border-border p-4">
            <MapLegend />
          </div>
        </DataCard>

        <AIInsightCard insight={routeInsight[0]!} />
      </div>

      <DataCard title="All Facilities">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility) => {
            const style = facilityStyles[facility.type];
            const Icon = style.icon;
            return (
              <li
                key={facility.id}
                className="flex items-start gap-3 rounded-lg border border-border p-3"
              >
                <span
                  className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md"
                  style={{ backgroundColor: `${style.color}1a`, color: style.color }}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{facility.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {facility.operational ? "Operational" : "Closed"}
                    {facility.wheelchairAccessible ? " · Accessible" : ""}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </DataCard>
    </div>
  );
}
