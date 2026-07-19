/**
 * StadiumOS AI — Design Tokens
 *
 * Single source of truth for the design system. Consumed by:
 *  - tailwind.config.ts (as CSS-variable-backed theme extensions)
 *  - styles/globals.css (as raw CSS custom properties, for light/dark themes)
 *  - Any component that needs a raw value outside Tailwind's class system
 *    (e.g. Recharts stroke/fill colors, which cannot take Tailwind classes).
 *
 * Do not hardcode colors, spacing, radii, or shadows anywhere else in the
 * codebase — reference tokens from here (or the matching Tailwind class)
 * so the design system stays centrally editable.
 */

/** Base color palette. Neutral-first, restrained accent — Cloud Console / Linear register. */
export const colorPalette = {
  neutral: {
    0: "#ffffff",
    50: "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#64748b",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a",
    950: "#020617",
  },
  brand: {
    50: "#eff6ff",
    100: "#dbeafe",
    200: "#bfdbfe",
    300: "#93c5fd",
    400: "#60a5fa",
    500: "#3b82f6",
    600: "#2563eb",
    700: "#1d4ed8",
    800: "#1e40af",
    900: "#1e3a8a",
  },
  success: {
    50: "#f0fdf4",
    200: "#bbf7d0",
    500: "#22c55e",
    600: "#16a34a",
    700: "#15803d",
  },
  warning: {
    50: "#fffbeb",
    200: "#fde68a",
    500: "#f59e0b",
    600: "#d97706",
    700: "#b45309",
  },
  danger: {
    50: "#fef2f2",
    200: "#fecaca",
    500: "#ef4444",
    600: "#dc2626",
    700: "#b91c1c",
  },
  info: {
    50: "#ecfeff",
    200: "#a5f3fc",
    500: "#06b6d4",
    600: "#0891b2",
  },
} as const;

/** Semantic role mapping — what a component should ask for, not raw color values. */
export const semanticColors = {
  light: {
    background: colorPalette.neutral[50],
    surface: colorPalette.neutral[0],
    surfaceSubtle: colorPalette.neutral[100],
    border: colorPalette.neutral[200],
    borderStrong: colorPalette.neutral[300],
    textPrimary: colorPalette.neutral[900],
    textSecondary: colorPalette.neutral[600],
    textTertiary: colorPalette.neutral[400],
    accent: colorPalette.brand[600],
    accentSubtle: colorPalette.brand[50],
  },
  dark: {
    background: colorPalette.neutral[950],
    surface: colorPalette.neutral[900],
    surfaceSubtle: colorPalette.neutral[800],
    border: colorPalette.neutral[800],
    borderStrong: colorPalette.neutral[700],
    textPrimary: colorPalette.neutral[50],
    textSecondary: colorPalette.neutral[400],
    textTertiary: colorPalette.neutral[500],
    accent: colorPalette.brand[500],
    accentSubtle: "rgba(59, 130, 246, 0.12)",
  },
} as const;

/** Status colors used by StatusBadge, AIInsightCard confidence levels, alert severities. */
export const statusColors = {
  critical: colorPalette.danger[600],
  high: colorPalette.warning[600],
  moderate: colorPalette.warning[500],
  low: colorPalette.success[600],
  info: colorPalette.info[600],
  neutral: colorPalette.neutral[500],
} as const;

/** Type scale — Major Third (1.25) ratio, capped for dashboard density. */
export const typeScale = {
  xs: { fontSize: "0.75rem", lineHeight: "1rem" }, // 12/16
  sm: { fontSize: "0.875rem", lineHeight: "1.25rem" }, // 14/20
  base: { fontSize: "1rem", lineHeight: "1.5rem" }, // 16/24
  lg: { fontSize: "1.125rem", lineHeight: "1.75rem" }, // 18/28
  xl: { fontSize: "1.25rem", lineHeight: "1.75rem" }, // 20/28
  "2xl": { fontSize: "1.5rem", lineHeight: "2rem" }, // 24/32
  "3xl": { fontSize: "1.875rem", lineHeight: "2.25rem" }, // 30/36
  "4xl": { fontSize: "2.25rem", lineHeight: "2.5rem" }, // 36/40
  "5xl": { fontSize: "3rem", lineHeight: "1.1" }, // 48
  "6xl": { fontSize: "3.75rem", lineHeight: "1.05" }, // 60
} as const;

export const fontWeights = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;

/** 4px base spacing scale. */
export const spacing = {
  0: "0px",
  0.5: "0.125rem",
  1: "0.25rem",
  1.5: "0.375rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  32: "8rem",
} as const;

/** Border radius system — consistent rounding across cards, buttons, inputs. */
export const radii = {
  none: "0px",
  sm: "0.375rem", // 6px — inputs, small chips
  md: "0.5rem", // 8px — buttons
  lg: "0.75rem", // 12px — cards
  xl: "1rem", // 16px — panels, modals
  "2xl": "1.25rem", // 20px — hero elements
  full: "9999px", // pills, avatars
} as const;

/** Elevation system — soft, restrained shadows. Never used decoratively; always signals stacking. */
export const elevation = {
  none: "none",
  xs: "0 1px 2px 0 rgb(15 23 42 / 0.04)",
  sm: "0 1px 3px 0 rgb(15 23 42 / 0.06), 0 1px 2px -1px rgb(15 23 42 / 0.06)",
  md: "0 4px 6px -1px rgb(15 23 42 / 0.07), 0 2px 4px -2px rgb(15 23 42 / 0.06)",
  lg: "0 10px 15px -3px rgb(15 23 42 / 0.08), 0 4px 6px -4px rgb(15 23 42 / 0.06)",
  xl: "0 20px 25px -5px rgb(15 23 42 / 0.10), 0 8px 10px -6px rgb(15 23 42 / 0.06)",
  /** Focus ring — accessibility-critical, always paired with focus-visible. */
  focusRing: "0 0 0 2px var(--color-background), 0 0 0 4px var(--color-accent)",
} as const;

/**
 * Motion durations/easings. All consumers must also check `usePreferences().reducedMotion`
 * (see /lib/hooks/usePreferences.ts) — these values define the "full motion" case only.
 */
export const motionTokens = {
  duration: {
    instant: 0.1,
    fast: 0.15,
    base: 0.25,
    slow: 0.4,
    slower: 0.6,
  },
  easing: {
    standard: [0.4, 0, 0.2, 1],
    decelerate: [0, 0, 0.2, 1],
    accelerate: [0.4, 0, 1, 1],
  },
} as const;

/** Icon sizing — Lucide icons must use one of these, never arbitrary px values. */
export const iconSizes = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
  xl: 24,
  "2xl": 32,
} as const;

/** Component variant registry — used by cva() calls to keep variant names consistent app-wide. */
export const componentVariants = {
  card: ["default", "elevated", "outline", "ghost"] as const,
  badge: ["default", "success", "warning", "danger", "info", "neutral"] as const,
  button: ["primary", "secondary", "outline", "ghost", "destructive", "link"] as const,
  buttonSize: ["sm", "default", "lg", "icon"] as const,
};

export type ThemeMode = "light" | "dark";
export type StatusLevel = keyof typeof statusColors;
