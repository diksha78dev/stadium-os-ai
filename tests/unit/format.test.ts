import { describe, it, expect } from "vitest";
import {
  formatRelativeTime,
  formatConfidence,
  confidenceLabel,
  formatPercent,
  formatNumber,
  clamp,
} from "@/lib/utils/format";

describe("formatRelativeTime", () => {
  const now = new Date("2026-07-19T12:00:00.000Z");

  it("returns 'just now' for timestamps within 5 seconds", () => {
    const ts = new Date(now.getTime() - 2000).toISOString();
    expect(formatRelativeTime(ts, now)).toBe("just now");
  });

  it("formats seconds", () => {
    const ts = new Date(now.getTime() - 30_000).toISOString();
    expect(formatRelativeTime(ts, now)).toBe("30s ago");
  });

  it("formats minutes", () => {
    const ts = new Date(now.getTime() - 5 * 60_000).toISOString();
    expect(formatRelativeTime(ts, now)).toBe("5m ago");
  });

  it("formats hours", () => {
    const ts = new Date(now.getTime() - 3 * 3_600_000).toISOString();
    expect(formatRelativeTime(ts, now)).toBe("3h ago");
  });

  it("formats days", () => {
    const ts = new Date(now.getTime() - 2 * 86_400_000).toISOString();
    expect(formatRelativeTime(ts, now)).toBe("2d ago");
  });
});

describe("formatConfidence", () => {
  it("converts a 0-1 confidence to a rounded percentage string", () => {
    expect(formatConfidence(0.87)).toBe("87%");
    expect(formatConfidence(0.5)).toBe("50%");
    expect(formatConfidence(1)).toBe("100%");
  });
});

describe("confidenceLabel", () => {
  it("labels >= 0.8 as High", () => {
    expect(confidenceLabel(0.8)).toBe("High");
    expect(confidenceLabel(0.95)).toBe("High");
  });

  it("labels 0.5-0.79 as Moderate", () => {
    expect(confidenceLabel(0.5)).toBe("Moderate");
    expect(confidenceLabel(0.79)).toBe("Moderate");
  });

  it("labels < 0.5 as Low", () => {
    expect(confidenceLabel(0.49)).toBe("Low");
    expect(confidenceLabel(0)).toBe("Low");
  });
});

describe("formatPercent / formatNumber", () => {
  it("formats percentages with fixed digits", () => {
    expect(formatPercent(64)).toBe("64%");
    expect(formatPercent(64.567, 1)).toBe("64.6%");
  });

  it("formats large numbers with locale separators", () => {
    expect(formatNumber(4820)).toBe("4,820");
  });
});

describe("clamp", () => {
  it("clamps values within range", () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-5, 0, 10)).toBe(0);
    expect(clamp(15, 0, 10)).toBe(10);
  });
});
