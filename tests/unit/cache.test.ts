import { describe, it, expect, vi } from "vitest";
import { getCached, setCached, buildCacheKey } from "@/lib/ai/cache";

describe("cache", () => {
  it("returns null for a key that was never set", () => {
    expect(getCached(`missing-${crypto.randomUUID()}`)).toBeNull();
  });

  it("returns the stored value before expiry", () => {
    const key = `key-${crypto.randomUUID()}`;
    setCached(key, { hello: "world" }, 10_000);
    expect(getCached(key)).toEqual({ hello: "world" });
  });

  it("expires the value after the TTL elapses", () => {
    vi.useFakeTimers();
    const start = new Date("2026-07-19T12:00:00.000Z");
    vi.setSystemTime(start);

    const key = `key-${crypto.randomUUID()}`;
    setCached(key, "value", 1000);
    expect(getCached(key)).toBe("value");

    vi.setSystemTime(new Date(start.getTime() + 1001));
    expect(getCached(key)).toBeNull();

    vi.useRealTimers();
  });
});

describe("buildCacheKey", () => {
  it("produces a stable, distinct key per module + payload combination", () => {
    const keyA = buildCacheKey("operational-brief", { a: 1 });
    const keyB = buildCacheKey("operational-brief", { a: 1 });
    const keyC = buildCacheKey("operational-brief", { a: 2 });
    const keyD = buildCacheKey("route-optimizer", { a: 1 });

    expect(keyA).toBe(keyB);
    expect(keyA).not.toBe(keyC);
    expect(keyA).not.toBe(keyD);
  });
});
