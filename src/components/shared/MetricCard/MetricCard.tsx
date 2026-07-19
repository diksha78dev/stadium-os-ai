import type { LucideIcon } from "lucide-react";
import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

interface MetricCardProps {
  label: string;
  value: string;
  icon?: LucideIcon;
  trend?: "up" | "down" | "flat";
  trendLabel?: string;
  trendTone?: "positive" | "negative" | "neutral";
  helpText?: string;
  className?: string;
}

const trendIcon = { up: ArrowUp, down: ArrowDown, flat: ArrowRight };

const trendToneClass: Record<NonNullable<MetricCardProps["trendTone"]>, string> = {
  positive: "text-success-600 dark:text-success-500",
  negative: "text-danger-600 dark:text-danger-500",
  neutral: "text-muted-foreground",
};

/**
 * Answers a single operational question at a glance: what is the metric,
 * where is it trending, should I care. Used across the Mission Control
 * dashboard grid.
 */
export function MetricCard({
  label,
  value,
  icon: Icon,
  trend,
  trendLabel,
  trendTone = "neutral",
  helpText,
  className,
}: MetricCardProps) {
  const TrendIcon = trend ? trendIcon[trend] : null;

  return (
    <Card className={cn("p-5", className)}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        {Icon && <Icon className="size-4 text-muted-foreground" aria-hidden="true" />}
      </div>
      <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-foreground">
        {value}
      </p>
      {(trendLabel || helpText) && (
        <div className="mt-1.5 flex items-center gap-1 text-xs">
          {TrendIcon && (
            <TrendIcon
              className={cn("size-3", trendToneClass[trendTone])}
              aria-hidden="true"
            />
          )}
          <span className={trendLabel ? trendToneClass[trendTone] : "text-muted-foreground"}>
            {trendLabel ?? helpText}
          </span>
        </div>
      )}
    </Card>
  );
}
