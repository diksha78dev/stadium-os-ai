import { NextResponse } from "next/server";
import type { RunAIModuleResult } from "./service";

/** Turns a RunAIModuleResult into the exact NextResponse every route returns — defined once. */
export function respondFromAIModule(result: RunAIModuleResult): NextResponse {
  if (!result.ok) {
    const headers = result.retryAfterMs
      ? { "Retry-After": String(Math.ceil(result.retryAfterMs / 1000)) }
      : undefined;
    return NextResponse.json({ error: result.message }, { status: result.status, headers });
  }

  return NextResponse.json({
    insights: result.insights,
    degraded: result.degraded,
    geminiConfigured: result.geminiConfigured,
  });
}

/** Standard 400 response for a failed Zod request-body validation. */
export function respondValidationError(message: string): NextResponse {
  return NextResponse.json({ error: `Invalid request: ${message}` }, { status: 400 });
}
