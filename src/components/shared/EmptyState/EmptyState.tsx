import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/** Original geometric SVG illustration — no external assets, no copyrighted imagery. */
function EmptyIllustration() {
  return (
    <svg
      width="120"
      height="90"
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="10" y="50" width="100" height="8" rx="4" className="fill-muted" />
      <rect x="24" y="34" width="72" height="8" rx="4" className="fill-muted" />
      <rect x="38" y="18" width="44" height="8" rx="4" className="fill-muted" />
      <circle cx="60" cy="66" r="3" className="fill-primary/40" />
      <circle cx="46" cy="66" r="3" className="fill-primary/25" />
      <circle cx="74" cy="66" r="3" className="fill-primary/25" />
    </svg>
  );
}

/** Consistent empty-state pattern: illustration, message, optional single action. */
export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-lg px-6 py-10 text-center",
        className,
      )}
    >
      <EmptyIllustration />
      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">{title}</p>
        {description && (
          <p className="max-w-xs text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      {actionLabel && onAction && (
        <Button size="sm" variant="outline" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
