import { describe, it, expect } from "vitest";
import {
  aiModelOutputSchema,
  aiModelOutputArraySchema,
  routeOptimizerRequestSchema,
  translateRequestSchema,
  transportAdvisorRequestSchema,
  incidentAnalyzerRequestSchema,
} from "@/lib/ai/schemas";

describe("aiModelOutputSchema", () => {
  const valid = {
    title: "North Concourse trending toward moderate congestion",
    confidence: 0.87,
    reasoningSummary: "Flow rate rising while capacity stays flat.",
    recommendedActions: ["Open auxiliary Gate 3"],
    riskLevel: "moderate" as const,
  };

  it("accepts a well-formed insight", () => {
    expect(aiModelOutputSchema.safeParse(valid).success).toBe(true);
  });

  it("accepts an insight without the optional riskLevel", () => {
    const { riskLevel, ...withoutRisk } = valid;
    expect(aiModelOutputSchema.safeParse(withoutRisk).success).toBe(true);
  });

  it("rejects confidence outside 0-1", () => {
    expect(aiModelOutputSchema.safeParse({ ...valid, confidence: 1.5 }).success).toBe(false);
    expect(aiModelOutputSchema.safeParse({ ...valid, confidence: -0.1 }).success).toBe(false);
  });

  it("rejects an empty recommendedActions array", () => {
    expect(aiModelOutputSchema.safeParse({ ...valid, recommendedActions: [] }).success).toBe(false);
  });

  it("rejects an invalid riskLevel value", () => {
    expect(aiModelOutputSchema.safeParse({ ...valid, riskLevel: "extreme" }).success).toBe(false);
  });

  it("rejects a missing title", () => {
    const { title, ...withoutTitle } = valid;
    expect(aiModelOutputSchema.safeParse(withoutTitle).success).toBe(false);
  });

  it("array schema rejects an empty array", () => {
    expect(aiModelOutputArraySchema.safeParse([]).success).toBe(false);
  });

  it("array schema rejects more than 3 insights", () => {
    expect(aiModelOutputArraySchema.safeParse([valid, valid, valid, valid]).success).toBe(false);
  });
});

describe("routeOptimizerRequestSchema", () => {
  it("requires both origin and destination", () => {
    expect(routeOptimizerRequestSchema.safeParse({ origin: "Metro Gate" }).success).toBe(false);
    expect(
      routeOptimizerRequestSchema.safeParse({ origin: "Metro Gate", destination: "Main Plaza" })
        .success,
    ).toBe(true);
  });

  it("defaults accessibilityNeeded to false", () => {
    const result = routeOptimizerRequestSchema.parse({ origin: "A", destination: "B" });
    expect(result.accessibilityNeeded).toBe(false);
  });

  it("rejects an empty origin string", () => {
    expect(
      routeOptimizerRequestSchema.safeParse({ origin: "", destination: "Main Plaza" }).success,
    ).toBe(false);
  });
});

describe("translateRequestSchema", () => {
  it("requires at least one target language", () => {
    expect(
      translateRequestSchema.safeParse({ announcement: "Gate closed", targetLanguages: [] })
        .success,
    ).toBe(false);
  });

  it("rejects more than 5 target languages", () => {
    expect(
      translateRequestSchema.safeParse({
        announcement: "Gate closed",
        targetLanguages: ["a", "b", "c", "d", "e", "f"],
      }).success,
    ).toBe(false);
  });

  it("accepts a valid request", () => {
    expect(
      translateRequestSchema.safeParse({
        announcement: "Gate 3 is closed",
        targetLanguages: ["Spanish", "French"],
      }).success,
    ).toBe(true);
  });
});

describe("transportAdvisorRequestSchema / incidentAnalyzerRequestSchema", () => {
  it("both accept an empty object (all fields optional)", () => {
    expect(transportAdvisorRequestSchema.safeParse({}).success).toBe(true);
    expect(incidentAnalyzerRequestSchema.safeParse({}).success).toBe(true);
  });
});
