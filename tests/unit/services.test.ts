import { describe, it, expect } from "vitest";
import { dataServices } from "@/lib/services";

describe("dataServices.crowd", () => {
  it("returns metrics within valid bounds for every zone", () => {
    const zones = dataServices.crowd();
    expect(zones.length).toBeGreaterThan(0);
    for (const zone of zones) {
      expect(zone.densityPercent).toBeGreaterThanOrEqual(0);
      expect(zone.densityPercent).toBeLessThanOrEqual(100);
      expect(zone.source).toBe("simulated");
      expect(["critical", "high", "moderate", "low"]).toContain(zone.riskLevel);
    }
  });

  it("marks zones at or above 80% density as high risk", () => {
    const zones = dataServices.crowd();
    const highDensityZones = zones.filter((z) => z.densityPercent >= 80);
    for (const zone of highDensityZones) {
      expect(["high", "critical"]).toContain(zone.riskLevel);
    }
  });
});

describe("dataServices.transport", () => {
  it("returns entries with non-negative ETA and 0-100 capacity", () => {
    const transport = dataServices.transport();
    expect(transport.length).toBeGreaterThan(0);
    for (const entry of transport) {
      expect(entry.etaMinutes).toBeGreaterThanOrEqual(0);
      expect(entry.capacityPercent).toBeGreaterThanOrEqual(0);
      expect(entry.capacityPercent).toBeLessThanOrEqual(100);
    }
  });
});

describe("dataServices sample AI recommendations", () => {
  const sampleGetters = [
    dataServices.sampleOperationalBrief,
    dataServices.sampleCrowdPrediction,
    dataServices.sampleRouteOptimizer,
    dataServices.sampleTransportAdvisor,
    dataServices.sampleSustainabilityAdvisor,
    dataServices.sampleIncidentAnalysis,
    dataServices.sampleVolunteerPlan,
    dataServices.sampleTranslation,
  ];

  it("every sample generator returns at least one insight with confidence in [0,1]", () => {
    for (const getSample of sampleGetters) {
      const [insight] = getSample();
      expect(insight).toBeDefined();
      expect(insight!.confidence).toBeGreaterThanOrEqual(0);
      expect(insight!.confidence).toBeLessThanOrEqual(1);
      expect(insight!.recommendedActions.length).toBeGreaterThan(0);
      expect(insight!.reasoningSummary.length).toBeGreaterThan(0);
    }
  });
});
