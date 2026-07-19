import { describe, it, expect, beforeEach, vi } from "vitest";
import { checkRateLimit, RATE_LIMIT_MAX_TOKENS, RATE_LIMIT_WINDOW_MS } from "@/lib/ai/rateLimiter";

describe("checkRateLimit", () => {
  beforeEach(() => {
    vi.useRealTimers();
  });

  it("allows requests up to the max token count", () => {
    const key = `test-key-${crypto.randomUUID()}`;
    for (let i = 0; i < RATE_LIMIT_MAX_TOKENS; i++) {
      expect(checkRateLimit(key).allowed).toBe(true);
    }
  });

  it("blocks the request once tokens are exhausted", () => {
    const key = `test-key-${crypto.randomUUID()}`;
    for (let i = 0; i < RATE_LIMIT_MAX_TOKENS; i++) {
      checkRateLimit(key);
    }
    const result = checkRateLimit(key);
    expect(result.allowed).toBe(false);
    expect(result.retryAfterMs).toBeGreaterThan(0);
  });

  it("refills tokens over time", () => {
    vi.useFakeTimers();
    const key = `test-key-${crypto.randomUUID()}`;
    const start = new Date("2026-07-19T12:00:00.000Z");
    vi.setSystemTime(start);

    for (let i = 0; i < RATE_LIMIT_MAX_TOKENS; i++) {
      checkRateLimit(key);
    }
    expect(checkRateLimit(key).allowed).toBe(false);

    // Advance past the full refill window.
    vi.setSystemTime(new Date(start.getTime() + RATE_LIMIT_WINDOW_MS + 1000));
    expect(checkRateLimit(key).allowed).toBe(true);

    vi.useRealTimers();
  });

  it("tracks distinct keys independently", () => {
    const keyA = `test-a-${crypto.randomUUID()}`;
    const keyB = `test-b-${crypto.randomUUID()}`;
    for (let i = 0; i < RATE_LIMIT_MAX_TOKENS; i++) {
      checkRateLimit(keyA);
    }
    expect(checkRateLimit(keyA).allowed).toBe(false);
    expect(checkRateLimit(keyB).allowed).toBe(true);
  });
});
