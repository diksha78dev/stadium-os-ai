import type { CarbonMetric, EnergyMetric, WasteMetric } from "@/types/domain";

export function getEnergyMetrics(): EnergyMetric[] {
  const now = new Date().toISOString();
  const base = { timestamp: now, source: "simulated" as const };
  return [
    { id: "e-elec", ...base, category: "electricity", valueKwhOrLiters: 4820, changePercent: -6 },
    { id: "e-water", ...base, category: "water", valueKwhOrLiters: 15200, changePercent: -3 },
    { id: "e-solar", ...base, category: "solar-generation", valueKwhOrLiters: 1200, changePercent: 12 },
  ];
}

export function getWasteMetrics(): WasteMetric[] {
  const now = new Date().toISOString();
  const base = { timestamp: now, source: "simulated" as const };
  return [
    { id: "w-recycle", ...base, category: "recyclable", kilograms: 890, diversionRatePercent: 68 },
    { id: "w-compost", ...base, category: "compost", kilograms: 340, diversionRatePercent: 68 },
    { id: "w-landfill", ...base, category: "landfill", kilograms: 520, diversionRatePercent: 68 },
  ];
}

export function getCarbonMetric(): CarbonMetric {
  return {
    id: "carbon-1",
    timestamp: new Date().toISOString(),
    source: "simulated",
    emissionsKgCo2e: 8400,
    offsetKgCo2e: 3530,
  };
}
