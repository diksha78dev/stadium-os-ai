import { Sparkles, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatConfidence, confidenceLabel, formatRelativeTime } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";
import type { AIRecommendation } from "@/types/domain";

interface AIInsightCardProps {
  insight: AIRecommendation;
  className?: string;
}

const confidenceTone: Record<ReturnType<typeof confidenceLabel>, string> = {
  High: "success",
  Moderate: "warning",
  Low: "danger",
} as const;

/**
 * The single rendering surface for every AI-generated recommendation across
 * all 7 AI modules (Operational Brief, Route Optimizer, Incident Analyzer,
 * Volunteer Planner, Sustainability Advisor, Transport Advisor, Multilingual
 * Assistant). Structural, not per-feature — this is what makes AI
 * transparency (confidence, timestamp, reasoning, actions) consistent and
 * testable in one place rather than seven.
 *
 * Every render includes an explicit decision-support disclaimer: AI output
 * is never presented as unquestionable truth.
 */
export function AIInsightCard({ insight, className }: AIInsightCardProps) {
  const confLabel = confidenceLabel(insight.confidence);
  const badgeVariant = confidenceTone[confLabel] as "success" | "warning" | "danger";

  return (
    <Card
      className={cn("border-l-2 border-l-primary", className)}
      role="region"
      aria-label={`AI insight: ${insight.title}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary" aria-hidden="true" />
            <CardTitle>{insight.title}</CardTitle>
          </div>
          {insight.riskLevel && <StatusBadge level={insight.riskLevel} />}
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Badge variant={badgeVariant} className="text-[11px]">
              {confLabel} confidence &middot; {formatConfidence(insight.confidence)}
            </Badge>
          </span>
          <span aria-hidden="true">&middot;</span>
          <time dateTime={insight.timestamp}>{formatRelativeTime(insight.timestamp)}</time>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pb-4">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Reasoning summary
          </p>
          <p className="text-sm leading-relaxed text-foreground">
            {insight.reasoningSummary}
          </p>
        </div>

        {insight.recommendedActions.length > 0 && (
          <div>
            <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Recommended actions
            </p>
            <ul className="space-y-1.5">
              {insight.recommendedActions.map((action, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                  <span
                    className="mt-1.5 size-1 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-start gap-2 rounded-md bg-muted/60 p-2.5 text-xs text-muted-foreground">
          <ShieldAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <p>
            AI-assisted decision support. Verify against live conditions before acting —
            this is not an autonomous or unquestionable system.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
