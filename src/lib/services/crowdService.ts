import type { CrowdMetric, ZoneName } from "@/types/domain";

const zones: ZoneName[] = [
  "North Concourse",
  "South Concourse",
  "East Stand",
  "West Stand",
  "Main Plaza",
  "Metro Gate",
];

/**
 * Simulated crowd data provider. Implements the same shape a production
 * IoT/ticketing-backed service would return — see ARCHITECTURE.md for the
 * documented swap point. Never called directly by components; always
 * accessed through the service index so the seam stays swappable.
 */
export function getCrowdMetrics(): CrowdMetric[] {
  const now = new Date().toISOString();
  const densities = [64, 38, 82, 45, 58, 71];
  const trends: CrowdMetric["trend"][] = [
    "stable",
    "falling",
    "rising",
    "stable",
    "rising",
    "falling",
  ];

  return zones.map((zone, i) => {
    const densityPercent = densities[i] ?? 50;
    return {
      id: `crowd-${zone.toLowerCase().replace(/\s/g, "-")}`,
      timestamp: now,
      source: "simulated",
      zone,
      densityPercent,
      flowRate: Math.round(densityPercent * 3.2),
      trend: trends[i] ?? "stable",
      riskLevel:
        densityPercent >= 80
          ? "high"
          : densityPercent >= 60
            ? "moderate"
            : "low",
    };
  });
}
