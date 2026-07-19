"use client";

import * as React from "react";
import { Users, Building2, HeartHandshake, ShieldCheck } from "lucide-react";
import { DataCard } from "@/components/shared/DataCard";
import { cn } from "@/lib/utils/cn";

type Role = "fan" | "organizer" | "volunteer" | "staff";

const roles: { value: Role; label: string; description: string; icon: typeof Users }[] = [
  { value: "fan", label: "Fan", description: "Navigation, transport, accessibility info", icon: Users },
  { value: "organizer", label: "Organizer", description: "Full operational visibility", icon: Building2 },
  { value: "volunteer", label: "Volunteer", description: "Deployment and zone assignments", icon: HeartHandshake },
  { value: "staff", label: "Stadium Staff", description: "Incidents, crowd, facilities", icon: ShieldCheck },
];

/**
 * Role selection is a local UI preference in this demo build — it scopes
 * which dashboard emphasis a person sees conceptually, but does not gate
 * access to routes (no auth layer in this environment). Persisted only for
 * the current session via component state.
 */
export function RoleSwitcher() {
  const [selectedRole, setSelectedRole] = React.useState<Role>("staff");

  return (
    <DataCard title="Your Role" ariaLabel="Select your platform role">
      <div
        role="radiogroup"
        aria-label="Select your role"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2"
      >
        {roles.map((role) => (
          <button
            key={role.value}
            role="radio"
            aria-checked={selectedRole === role.value}
            onClick={() => setSelectedRole(role.value)}
            className={cn(
              "flex items-start gap-3 rounded-lg border p-3.5 text-left transition-colors",
              selectedRole === role.value
                ? "border-primary bg-primary/5"
                : "border-border hover:bg-secondary",
            )}
          >
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-md",
                selectedRole === role.value
                  ? "bg-primary/15 text-primary"
                  : "bg-secondary text-muted-foreground",
              )}
            >
              <role.icon className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">{role.label}</p>
              <p className="text-xs text-muted-foreground">{role.description}</p>
            </div>
          </button>
        ))}
      </div>
    </DataCard>
  );
}
