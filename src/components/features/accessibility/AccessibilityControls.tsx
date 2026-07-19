"use client";

import { Contrast, Type, Eye } from "lucide-react";
import { DataCard } from "@/components/shared/DataCard";
import { Switch } from "@/components/ui/switch";
import { usePreferences, type TextScale } from "@/providers/PreferencesProvider";
import { cn } from "@/lib/utils/cn";

const textScaleOptions: { value: TextScale; label: string }[] = [
  { value: "100", label: "Default" },
  { value: "112", label: "Large" },
  { value: "125", label: "Extra Large" },
];

/**
 * The live control surface for global accessibility preferences (defined in
 * PreferencesProvider). Every toggle here takes effect app-wide immediately —
 * this is the same state consumed by globals.css and every animated component.
 */
export function AccessibilityControls() {
  const {
    highContrast,
    reducedMotion,
    textScale,
    setHighContrast,
    setReducedMotion,
    setTextScale,
  } = usePreferences();

  return (
    <DataCard title="Display & Motion Preferences" icon={Eye}>
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Contrast className="mt-0.5 size-4 text-muted-foreground" aria-hidden="true" />
            <div>
              <label htmlFor="high-contrast-toggle" className="text-sm font-medium text-foreground">
                High contrast mode
              </label>
              <p className="text-xs text-muted-foreground">
                Increases border and text contrast across the platform
              </p>
            </div>
          </div>
          <Switch
            id="high-contrast-toggle"
            checked={highContrast}
            onCheckedChange={setHighContrast}
            aria-label="Toggle high contrast mode"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Eye className="mt-0.5 size-4 text-muted-foreground" aria-hidden="true" />
            <div>
              <label htmlFor="reduced-motion-toggle" className="text-sm font-medium text-foreground">
                Reduced motion
              </label>
              <p className="text-xs text-muted-foreground">
                Replaces animations with simple fades across the platform
              </p>
            </div>
          </div>
          <Switch
            id="reduced-motion-toggle"
            checked={reducedMotion}
            onCheckedChange={setReducedMotion}
            aria-label="Toggle reduced motion"
          />
        </div>

        <div>
          <div className="mb-2 flex items-start gap-3">
            <Type className="mt-0.5 size-4 text-muted-foreground" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-foreground">Text size</p>
              <p className="text-xs text-muted-foreground">Scales all text app-wide</p>
            </div>
          </div>
          <div
            role="radiogroup"
            aria-label="Text size"
            className="ml-7 flex gap-2"
          >
            {textScaleOptions.map((option) => (
              <button
                key={option.value}
                role="radio"
                aria-checked={textScale === option.value}
                onClick={() => setTextScale(option.value)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  textScale === option.value
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:bg-secondary",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </DataCard>
  );
}
