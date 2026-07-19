import { randomUUID } from "crypto";
import type { AIModule, AIRecommendation } from "@/types/domain";
import { generateFromGemini, isGeminiConfigured } from "./client";
import { checkRateLimit, getRateLimitKey } from "./rateLimiter";
import { getCached, setCached, buildCacheKey } from "./cache";
import type { AIModelOutput } from "./schemas";

export interface RunAIModuleArgs {
  module: AIModule;
  request: Request;
  /** Payload used to key the cache — pass the validated request body (or {} for input-less modules). */
  cachePayload: unknown;
  buildPrompt: () => string;
  /** Deterministic fallback used when Gemini is unconfigured or fails after retry. Never leaves the caller with nothing. */
  fallback: () => AIModelOutput[];
  cacheTtlMs?: number;
}

export type RunAIModuleResult =
  | { ok: true; status: 200; insights: AIRecommendation[]; degraded: boolean; geminiConfigured: boolean }
  | { ok: false; status: number; message: string; retryAfterMs?: number };

const DEFAULT_CACHE_TTL_MS = 45_000;

/**
 * The one pipeline every AI route runs through:
 *   rate limit -> cache check -> generate (with 1 retry) -> validated
 *   structured output -> graceful fallback on failure -> cache -> respond.
 *
 * Route handlers never call generateFromGemini directly and never build
 * an AIRecommendation by hand — this is the only place either happens.
 */
export async function runAIModule(args: RunAIModuleArgs): Promise<RunAIModuleResult> {
  const { module, request, cachePayload, buildPrompt, fallback, cacheTtlMs = DEFAULT_CACHE_TTL_MS } = args;

  const rateLimitKey = getRateLimitKey(request);
  const rateLimit = checkRateLimit(rateLimitKey);
  if (!rateLimit.allowed) {
    return {
      ok: false,
      status: 429,
      message: "Rate limit exceeded — please wait a moment before requesting another AI insight.",
      retryAfterMs: rateLimit.retryAfterMs,
    };
  }

  const cacheKey = buildCacheKey(module, cachePayload);
  const cached = getCached<AIRecommendation[]>(cacheKey);
  if (cached) {
    return { ok: true, status: 200, insights: cached, degraded: false, geminiConfigured: isGeminiConfigured() };
  }

  let modelOutputs: AIModelOutput[];
  let degraded = false;

  try {
    modelOutputs = await generateWithSingleRetry(buildPrompt);
  } catch {
    // Graceful degradation: fall back to deterministic sample data (backed
    // by the same domain services) rather than surfacing a dead end to the UI.
    modelOutputs = fallback();
    degraded = true;
  }

  const insights = modelOutputs.map((output) => toRecommendation(module, output));
  setCached(cacheKey, insights, cacheTtlMs);

  return { ok: true, status: 200, insights, degraded, geminiConfigured: isGeminiConfigured() };
}

async function generateWithSingleRetry(buildPrompt: () => string): Promise<AIModelOutput[]> {
  try {
    return await generateFromGemini(buildPrompt());
  } catch {
    return await generateFromGemini(buildPrompt());
  }
}

function toRecommendation(module: AIModule, output: AIModelOutput): AIRecommendation {
  return {
    id: randomUUID(),
    timestamp: new Date().toISOString(),
    // Underlying venue telemetry is simulated in this build regardless of
    // whether the Gemini call itself succeeded — see ARCHITECTURE.md.
    source: "simulated",
    module,
    title: output.title,
    confidence: output.confidence,
    reasoningSummary: output.reasoningSummary,
    recommendedActions: output.recommendedActions,
    riskLevel: output.riskLevel,
  };
}
