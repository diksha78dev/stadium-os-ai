"use client";

import * as React from "react";
import { AIModulePanel } from "./AIModulePanel";
import { dataServices } from "@/lib/services";

export function IncidentAnalyzerModule() {
  const incidents = React.useMemo(() => dataServices.incidents(), []);
  const [incidentId, setIncidentId] = React.useState<string>("");

  return (
    <AIModulePanel
      title="Incident Analyzer"
      icon="siren"
      description="Prioritizes open incidents by operational risk and recommends an immediate response."
      endpoint="/api/ai/incident-analyzer"
      payload={incidentId ? { incidentId } : {}}
      controls={
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted-foreground">
            Focus on a specific incident (optional)
          </span>
          <select
            value={incidentId}
            onChange={(e) => setIncidentId(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-2.5 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">All open incidents</option>
            {incidents.map((incident) => (
              <option key={incident.id} value={incident.id}>
                {incident.category} — {incident.zone}
              </option>
            ))}
          </select>
        </label>
      }
    />
  );
}
