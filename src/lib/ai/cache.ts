/**
 * In-memory response cache for AI module outputs, keyed by module + request
 * payload. Prevents redundant Gemini calls when multiple clients (or a
 * single client re-rendering) request the same insight within the TTL
 * window. Same process-local caveat as rateLimiter.ts — see SECURITY.md.
 */
interface CacheEntry<T> {
  data: T;
  expiresAtMs: number;
}

const store = new Map<string, CacheEntry<unknown>>();

export function getCached<T>(key: string): T | null {
  const entry = store.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAtMs) {
    store.delete(key);
    return null;
  }
  return entry.data as T;
}

export function setCached<T>(key: string, data: T, ttlMs: number): void {
  store.set(key, { data, expiresAtMs: Date.now() + ttlMs });
}

/** Builds a stable cache key from a module name and its request payload. */
export function buildCacheKey(module: string, payload: unknown): string {
  return `${module}:${JSON.stringify(payload)}`;
}
