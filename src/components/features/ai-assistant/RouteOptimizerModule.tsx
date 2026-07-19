"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { AIModulePanel } from "./AIModulePanel";

export function RouteOptimizerModule() {
  const [origin, setOrigin] = React.useState("Metro Gate");
  const [destination, setDestination] = React.useState("Main Plaza");
  const [accessibilityNeeded, setAccessibilityNeeded] = React.useState(false);
  const [payload, setPayload] = React.useState<{
    origin: string;
    destination: string;
    accessibilityNeeded: boolean;
  } | null>(null);

  return (
    <AIModulePanel
      title="Route Optimizer"
      icon="map-pinned"
      description="Generates the fastest safe route between two points, using live density and facility data."
      endpoint="/api/ai/route-optimizer"
      payload={payload ?? {}}
      enabled={payload !== null}
      controls={
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPayload({ origin, destination, accessibilityNeeded });
          }}
          className="space-y-2.5"
        >
          <div className="grid grid-cols-2 gap-2">
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Origin</span>
              <input
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                maxLength={80}
                className="w-full rounded-md border border-border bg-background px-2.5 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-muted-foreground">Destination</span>
              <input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                maxLength={80}
                className="w-full rounded-md border border-border bg-background px-2.5 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
          </div>
          <div className="flex items-center justify-between">
            <label htmlFor="route-a11y" className="text-xs text-muted-foreground">
              Require wheelchair-accessible route
            </label>
            <Switch
              id="route-a11y"
              checked={accessibilityNeeded}
              onCheckedChange={setAccessibilityNeeded}
            />
          </div>
          <Button type="submit" size="sm" className="w-full">
            Generate route
          </Button>
        </form>
      }
    />
  );
}
