"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { DataCard } from "@/components/shared/DataCard";
import { cn } from "@/lib/utils/cn";

const themeOptions = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export function ThemeSettings() {
  const { theme, setTheme } = useTheme();

  return (
    <DataCard title="Appearance" ariaLabel="Theme selection">
      <div role="radiogroup" aria-label="Color theme" className="flex gap-2">
        {themeOptions.map((option) => (
          <button
            key={option.value}
            role="radio"
            aria-checked={theme === option.value}
            onClick={() => setTheme(option.value)}
            className={cn(
              "flex flex-1 flex-col items-center gap-1.5 rounded-md border px-3 py-3 text-xs font-medium transition-colors",
              theme === option.value
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:bg-secondary",
            )}
          >
            <option.icon className="size-4" aria-hidden="true" />
            {option.label}
          </button>
        ))}
      </div>
    </DataCard>
  );
}
