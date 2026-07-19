import { describe, it, expect } from "vitest";
import { toModelOutputs } from "@/lib/ai/adapters";
import type { AIRecommendation } from "@/types/domain";

describe("toModelOutputs", () => {
  it("strips record-metadata fields and keeps content fields", () => {
    const recommendation: AIRecommendation = {
      id: "rec-1",
      timestamp: "2026-07-19T12:00:00.000Z",
      source: "simulated",
      module: "operational-brief",
      title: "Test insight",
      confidence: 0.75,
      reasoningSummary: "Because of reasons.",
      recommendedActions: ["Do the thing"],
      riskLevel: "low",
    };

    const [output] = toModelOutputs([recommendation]);

    expect(output).toEqual({
      title: "Test insight",
      confidence: 0.75,
      reasoningSummary: "Because of reasons.",
      recommendedActions: ["Do the thing"],
      riskLevel: "low",
    });
    expect(output).not.toHaveProperty("id");
    expect(output).not.toHaveProperty("timestamp");
    expect(output).not.toHaveProperty("source");
    expect(output).not.toHaveProperty("module");
  });

  it("maps an empty array to an empty array", () => {
    expect(toModelOutputs([])).toEqual([]);
  });
});
