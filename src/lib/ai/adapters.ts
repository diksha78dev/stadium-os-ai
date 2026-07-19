import type { AIRecommendation } from "@/types/domain";
import type { AIModelOutput } from "./schemas";

/**
 * Strips the record-metadata fields (id/timestamp/source/module) from
 * existing sample AIRecommendation data so it can serve as a fallback
 * AIModelOutput — reused by every route's `fallback` argument instead of
 * duplicating recommendation content.
 */
export function toModelOutputs(recommendations: AIRecommendation[]): AIModelOutput[] {
  return recommendations.map((r) => ({
    title: r.title,
    confidence: r.confidence,
    reasoningSummary: r.reasoningSummary,
    recommendedActions: r.recommendedActions,
    riskLevel: r.riskLevel,
  }));
}
