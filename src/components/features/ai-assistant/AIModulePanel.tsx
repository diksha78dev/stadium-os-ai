"use client";

import {
  Sparkles,
  LayoutDashboard,
  Users2,
  Leaf,
  Siren,
  MapPinned,
  Bus,
  Languages,
  RotateCw,
  type LucideIcon,
} from "lucide-react";
import { DataCard } from "@/components/shared/DataCard";
import { AIInsightCard, AIInsightCardSkeleton } from "@/components/shared/AIInsightCard";
import { ErrorState } from "@/components/shared/ErrorState";
import { Button } from "@/components/ui/button";
import { useAIInsight } from "@/lib/hooks/useAIInsight";

/**
 * String-keyed icon registry. AIModulePanel is a Client Component; a Server
 * Component (the AI Assistant page) cannot pass a Lucide icon component
 * reference to it directly — function/component values aren't serializable
 * across the server->client boundary. Passing a key instead keeps the page
 * a server component while still letting each module pick its own icon.
 */
const iconRegistry = {
  sparkles: Sparkles,
  "layout-dashboard": LayoutDashboard,
  "users-2": Users2,
  leaf: Leaf,
  siren: Siren,
  "map-pinned": MapPinned,
  bus: Bus,
  languages: Languages,
} satisfies Record<string, LucideIcon>;

export type AIModuleIconKey = keyof typeof iconRegistry;

interface AIModulePanelProps {
  title: string;
  icon: AIModuleIconKey;
  description: string;
  endpoint: string;
  payload: Record<string, unknown>;
  enabled?: boolean;
  /** Optional input controls (forms) rendered above the result, e.g. route origin/destination fields. */
  controls?: React.ReactNode;
}

/**
 * The single rendering shell every AI Assistant module runs through — owns
 * the fetch (via useAIInsight, itself shared with the dashboard/other
 * pages), and renders the loading/error/stale/success states consistently.
 * Module-specific pages only supply an endpoint, payload, and optional
 * input controls — never their own fetch or card-rendering logic.
 */
export function AIModulePanel({
  title,
  icon,
  description,
  endpoint,
  payload,
  enabled = true,
  controls,
}: AIModulePanelProps) {
  const Icon = iconRegistry[icon];
  const { data, isLoading, isStale, error, refetch } = useAIInsight({ endpoint, payload, enabled });

  return (
    <DataCard
      title={title}
      icon={Icon}
      action={
        <Button variant="ghost" size="icon" onClick={refetch} aria-label={`Refresh ${title}`}>
          <RotateCw className="size-3.5" />
        </Button>
      }
    >
      <p className="mb-3 text-xs text-muted-foreground">{description}</p>

      {controls && <div className="mb-4">{controls}</div>}

      <div className="space-y-3">
        {isLoading && !data && <AIInsightCardSkeleton />}

        {error && !data && (
          <ErrorState compact title="Couldn't load this insight" onRetry={refetch} />
        )}

        {!enabled && !data && !isLoading && (
          <p className="rounded-md bg-muted/60 p-3 text-xs text-muted-foreground">
            Fill in the details above and generate to see an AI recommendation.
          </p>
        )}

        {data?.map((insight) => <AIInsightCard key={insight.id} insight={insight} />)}

        {isStale && (
          <p className="text-xs text-warning-600 dark:text-warning-500">
            Showing last-known data — live refresh failed. Retry above.
          </p>
        )}
      </div>
    </DataCard>
  );
}
