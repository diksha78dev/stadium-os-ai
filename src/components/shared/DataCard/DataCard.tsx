import type { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

interface DataCardProps {
  title: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  /** Accessible label for the card region; falls back to title. */
  ariaLabel?: string;
}

/**
 * Generic dashboard widget shell. Handles the common header pattern
 * (icon + title + optional action) so feature widgets only implement
 * their content. Pair with EmptyState/ErrorState/Skeleton loaders in
 * `children` for the loading/error/empty cases.
 */
export function DataCard({
  title,
  icon: Icon,
  action,
  children,
  className,
  contentClassName,
  ariaLabel,
}: DataCardProps) {
  return (
    <Card className={cn("flex flex-col", className)} role="region" aria-label={ariaLabel ?? title}>
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="flex items-center gap-2 text-sm">
          {Icon && <Icon className="size-4 text-muted-foreground" aria-hidden="true" />}
          {title}
        </CardTitle>
        {action}
      </CardHeader>
      <CardContent className={cn("flex-1 pt-0", contentClassName)}>{children}</CardContent>
    </Card>
  );
}
