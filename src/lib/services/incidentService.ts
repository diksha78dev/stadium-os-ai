import type { Incident } from "@/types/domain";

export function getIncidents(): Incident[] {
  const now = new Date();
  const iso = (offsetMin: number) => new Date(now.getTime() - offsetMin * 60_000).toISOString();

  return [
    {
      id: "inc-1",
      timestamp: iso(4),
      source: "simulated",
      category: "crowd-congestion",
      zone: "North Concourse",
      description: "Queue buildup at Gate 1 exceeding 12-minute wait, driven by a single-lane bag check.",
      riskLevel: "moderate",
      status: "responding",
    },
    {
      id: "inc-2",
      timestamp: iso(18),
      source: "simulated",
      category: "medical",
      zone: "East Stand",
      description: "Fan reported heat-related discomfort in upper tier, Section E12.",
      riskLevel: "low",
      status: "resolved",
    },
    {
      id: "inc-3",
      timestamp: iso(2),
      source: "simulated",
      category: "infrastructure",
      zone: "West Stand",
      description: "Escalator 3 in West Stand reporting intermittent stalls.",
      riskLevel: "high",
      status: "open",
    },
    {
      id: "inc-4",
      timestamp: iso(31),
      source: "simulated",
      category: "weather",
      zone: "Main Plaza",
      description: "Wind gusts approaching advisory threshold near Main Plaza canopy.",
      riskLevel: "moderate",
      status: "responding",
    },
  ];
}
