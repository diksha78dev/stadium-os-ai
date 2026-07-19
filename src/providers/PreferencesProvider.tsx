"use client";

import * as React from "react";

export type TextScale = "100" | "112" | "125";

export interface Preferences {
  highContrast: boolean;
  reducedMotion: boolean;
  textScale: TextScale;
}

interface PreferencesContextValue extends Preferences {
  setHighContrast: (value: boolean) => void;
  setReducedMotion: (value: boolean) => void;
  setTextScale: (value: TextScale) => void;
  resetPreferences: () => void;
}

const STORAGE_KEY = "stadiumos-preferences";

const defaultPreferences: Preferences = {
  highContrast: false,
  reducedMotion: false,
  textScale: "100",
};

const PreferencesContext = React.createContext<PreferencesContextValue | null>(null);

function readStoredPreferences(): Preferences {
  if (typeof window === "undefined") return defaultPreferences;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      return { ...defaultPreferences, reducedMotion: prefersReducedMotion };
    }
    return { ...defaultPreferences, ...JSON.parse(raw) };
  } catch {
    return defaultPreferences;
  }
}

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] = React.useState<Preferences>(defaultPreferences);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setPreferences(readStoredPreferences());
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.classList.toggle("high-contrast", preferences.highContrast);
    root.classList.toggle("motion-reduced", preferences.reducedMotion);
    root.classList.remove("text-scale-112", "text-scale-125");
    if (preferences.textScale !== "100") {
      root.classList.add(`text-scale-${preferences.textScale}`);
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  }, [preferences, hydrated]);

  const value = React.useMemo<PreferencesContextValue>(
    () => ({
      ...preferences,
      setHighContrast: (value) => setPreferences((p) => ({ ...p, highContrast: value })),
      setReducedMotion: (value) => setPreferences((p) => ({ ...p, reducedMotion: value })),
      setTextScale: (value) => setPreferences((p) => ({ ...p, textScale: value })),
      resetPreferences: () => setPreferences(defaultPreferences),
    }),
    [preferences],
  );

  return (
    <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = React.useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within a PreferencesProvider");
  }
  return ctx;
}
