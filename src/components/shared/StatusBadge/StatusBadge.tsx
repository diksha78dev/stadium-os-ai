import { AlertTriangle, AlertCircle, CheckCircle2, Info, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";
import type { RiskLevel } from "@/types/domain";

const riskConfig: Record<
  RiskLevel,
  { label: string; variant: "danger" | "warning" | "info" | "success"; icon: typeof AlertTriangle }
> = {
  critical: { label: "Critical", variant: "danger", icon: AlertTriangle },
  high: { label: "High", variant: "warning", icon: AlertCircle },
  moderate: { label: "Moderate", variant: "info", icon: Info },
  low: { label: "Low", variant: "success", icon: CheckCircle2 },
};

interface StatusBadgeProps {
  level: RiskLevel;
  className?: string;
  showIcon?: boolean;
}

/** Renders a risk/status level with a consistent color + icon mapping app-wide. */
export function StatusBadge({ level, className, showIcon = true }: StatusBadgeProps) {
  const config = riskConfig[level];
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className={cn("capitalize", className)}>
      {showIcon && <Icon className="size-3" aria-hidden="true" />}
      <span>{config.label}</span>
    </Badge>
  );
}

interface OperationalStatusBadgeProps {
  status: "on-time" | "delayed" | "disrupted" | "closed" | "operational" | "offline";
  className?: string;
}

const operationalConfig = {
  "on-time": { label: "On Time", variant: "success" as const },
  operational: { label: "Operational", variant: "success" as const },
  delayed: { label: "Delayed", variant: "warning" as const },
  disrupted: { label: "Disrupted", variant: "danger" as const },
  closed: { label: "Closed", variant: "neutral" as const },
  offline: { label: "Offline", variant: "neutral" as const },
};

export function OperationalStatusBadge({ status, className }: OperationalStatusBadgeProps) {
  const config = operationalConfig[status];
  return (
    <Badge variant={config.variant} className={className}>
      <Minus className="size-3" aria-hidden="true" />
      {config.label}
    </Badge>
  );
}
