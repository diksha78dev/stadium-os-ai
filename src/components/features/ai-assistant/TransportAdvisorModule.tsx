"use client";

import * as React from "react";
import { AIModulePanel } from "./AIModulePanel";

const modes = [
  { value: "", label: "No preference" },
  { value: "metro", label: "Metro" },
  { value: "bus", label: "Bus" },
  { value: "rideshare", label: "Rideshare" },
  { value: "parking", label: "Parking" },
];

export function TransportAdvisorModule() {
  const [preferredMode, setPreferredMode] = React.useState("");

  return (
    <AIModulePanel
      title="Transportation Advisor"
      icon="bus"
      description="Recommends the fastest reliable transport option given live conditions."
      endpoint="/api/ai/transport-advisor"
      payload={preferredMode ? { preferredMode } : {}}
      controls={
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">Preferred mode</span>
          <select
            value={preferredMode}
            onChange={(e) => setPreferredMode(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-2.5 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {modes.map((mode) => (
              <option key={mode.value} value={mode.value}>
                {mode.label}
              </option>
            ))}
          </select>
        </label>
      }
    />
  );
}
