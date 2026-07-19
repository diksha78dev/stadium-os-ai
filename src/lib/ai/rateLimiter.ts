/**
 * In-memory token-bucket rate limiter for /api/ai/* routes.
 *
 * Limit: 10 requests per 60 seconds per key, refilled continuously
 * (not in discrete windows) so a burst doesn't get a free reset at the
 * minute boundary.
 *
 * This is process-local: on a serverless platform with multiple instances,
 * each instance enforces its own bucket. That's an accepted tradeoff for
 * this build — documented in SECURITY.md — with a shared store (e.g.
 * Redis/Upstash) as the production upgrade path. The interface below
 * (`checkRateLimit`) is intentionally the only integration point, so
 * swapping the backing store later doesn't touch any route handler.
 */
export const RATE_LIMIT_MAX_TOKENS = 10;
export const RATE_LIMIT_WINDOW_MS = 60_000;

const REFILL_RATE_PER_MS = RATE_LIMIT_MAX_TOKENS / RATE_LIMIT_WINDOW_MS;

interface Bucket {
  tokens: number;
  lastRefillMs: number;
}

const buckets = new Map<string, Bucket>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterMs?: number;
}

export function checkRateLimit(key: string): RateLimitResult {
  const now = Date.now();
  const existing = buckets.get(key) ?? { tokens: RATE_LIMIT_MAX_TOKENS, lastRefillMs: now };

  const elapsedMs = now - existing.lastRefillMs;
  const refilledTokens = Math.min(
    RATE_LIMIT_MAX_TOKENS,
    existing.tokens + elapsedMs * REFILL_RATE_PER_MS,
  );

  if (refilledTokens < 1) {
    buckets.set(key, { tokens: refilledTokens, lastRefillMs: now });
    const msUntilNextToken = Math.ceil((1 - refilledTokens) / REFILL_RATE_PER_MS);
    return { allowed: false, remaining: 0, retryAfterMs: msUntilNextToken };
  }

  buckets.set(key, { tokens: refilledTokens - 1, lastRefillMs: now });
  return { allowed: true, remaining: Math.floor(refilledTokens - 1) };
}

/** Derives a rate-limit key from the request — falls back to a shared key if no IP is available. */
export function getRateLimitKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  return forwardedFor?.split(",")[0]?.trim() || realIp || "anonymous";
}
