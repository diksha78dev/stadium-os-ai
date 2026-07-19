import { z } from "zod";

/** Matches the domain RiskLevel union — kept in lockstep with types/domain.ts. */
export const riskLevelSchema = z.enum(["critical", "high", "moderate", "low"]);

/**
 * The exact JSON shape every Gemini call is instructed to return. This is
 * the single structured-output contract shared by all 7 AI modules — see
 * lib/ai/prompts/shared.ts, which embeds this shape in every prompt.
 */
export const aiModelOutputSchema = z.object({
  title: z.string().min(1).max(160),
  confidence: z.number().min(0).max(1),
  reasoningSummary: z.string().min(1).max(600),
  recommendedActions: z.array(z.string().min(1).max(220)).min(1).max(6),
  riskLevel: riskLevelSchema.optional(),
});

export type AIModelOutput = z.infer<typeof aiModelOutputSchema>;

/** Gemini is instructed to return an array of 1-3 insights per call. */
export const aiModelOutputArraySchema = z.array(aiModelOutputSchema).min(1).max(3);

// ---------------------------------------------------------------------------
// Per-route request body schemas. Every route validates its body against
// one of these before it touches a prompt template.
// ---------------------------------------------------------------------------

export const routeOptimizerRequestSchema = z.object({
  origin: z.string().trim().min(1).max(80),
  destination: z.string().trim().min(1).max(80),
  accessibilityNeeded: z.boolean().optional().default(false),
});
export type RouteOptimizerRequest = z.infer<typeof routeOptimizerRequestSchema>;

export const incidentAnalyzerRequestSchema = z.object({
  incidentId: z.string().trim().max(80).optional(),
});
export type IncidentAnalyzerRequest = z.infer<typeof incidentAnalyzerRequestSchema>;

export const transportAdvisorRequestSchema = z.object({
  preferredMode: z.string().trim().max(40).optional(),
});
export type TransportAdvisorRequest = z.infer<typeof transportAdvisorRequestSchema>;

export const translateRequestSchema = z.object({
  announcement: z.string().trim().min(1).max(500),
  targetLanguages: z.array(z.string().trim().min(1).max(40)).min(1).max(5),
});
export type TranslateRequest = z.infer<typeof translateRequestSchema>;

/** Empty-body routes still validate against this so a malformed body 400s cleanly. */
export const emptyRequestSchema = z.object({}).strict().optional();
