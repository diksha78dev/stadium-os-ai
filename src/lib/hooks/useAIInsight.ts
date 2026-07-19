"use client";

import * as React from "react";
import type { AIRecommendation } from "@/types/domain";

interface UseAIInsightOptions {
  /** API route to POST to, e.g. "/api/ai/brief" */
  endpoint: string;
  /** Request body sent to the AI route. */
  payload: Record<string, unknown>;
  /** Cache time-to-live in ms before a result is considered stale. Default 60s. */
  cacheTtlMs?: number;
  /** Fetch immediately on mount. Default true. */
  enabled?: boolean;
}

interface UseAIInsightResult {
  data: AIRecommendation[] | null;
  isLoading: boolean;
  isStale: boolean;
  error: string | null;
  refetch: () => void;
}

/** In-memory cache shared across hook instances within a session, keyed by endpoint+payload. */
const cache = new Map<string, { data: AIRecommendation[]; fetchedAt: number }>();

function cacheKey(endpoint: string, payload: Record<string, unknown>): string {
  return `${endpoint}:${JSON.stringify(payload)}`;
}

/**
 * Fetches AI-generated insights from a server route, with:
 *  - request de-duplication via in-memory cache (avoids hammering the AI
 *    route when multiple widgets request the same insight in a short window)
 *  - a single automatic retry on failure
 *  - graceful degradation: on repeated failure, falls back to last-known-good
 *    cached data marked `isStale`, instead of a permanent error/spinner
 */
export function useAIInsight({
  endpoint,
  payload,
  cacheTtlMs = 60_000,
  enabled = true,
}: UseAIInsightOptions): UseAIInsightResult {
  const [data, setData] = React.useState<AIRecommendation[] | null>(null);
  const [isLoading, setIsLoading] = React.useState(enabled);
  const [isStale, setIsStale] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const payloadKey = JSON.stringify(payload);

  const fetchInsight = React.useCallback(
    async (isRetry = false) => {
      const key = cacheKey(endpoint, payload);
      const cached = cache.get(key);
      const now = Date.now();

      if (cached && now - cached.fetchedAt < cacheTtlMs) {
        setData(cached.data);
        setIsStale(false);
        setIsLoading(false);
        setError(null);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const json = (await res.json()) as { insights: AIRecommendation[] };
        cache.set(key, { data: json.insights, fetchedAt: Date.now() });
        setData(json.insights);
        setIsStale(false);
        setError(null);
      } catch (err) {
        if (!isRetry) {
          // single automatic retry
          await fetchInsight(true);
          return;
        }
        // Exhausted retry budget: fall back to last-known-good cached data.
        if (cached) {
          setData(cached.data);
          setIsStale(true);
          setError(null);
        } else {
          setError(err instanceof Error ? err.message : "Failed to load AI insight.");
        }
      } finally {
        setIsLoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [endpoint, payloadKey, cacheTtlMs],
  );

  React.useEffect(() => {
    if (enabled) fetchInsight();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, fetchInsight]);

  return { data, isLoading, isStale, error, refetch: () => fetchInsight() };
}
