/**
 * Framer Motion variant library.
 *
 * All variants are defined in "full motion" form. Components must call
 * `withMotionPreference(variants, reducedMotion)` (or use the `useMotionVariants`
 * hook) before passing them to <motion.*> — this collapses transforms to
 * opacity-only fades when the user has reduced motion enabled, satisfying
 * WCAG 2.3.3 (Animation from Interactions).
 */
import type { Variants } from "framer-motion";
import { motionTokens } from "./tokens";

const { duration, easing } = motionTokens;

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.base, ease: easing.standard } },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: easing.decelerate },
  },
};

export const fadeInScale: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.base, ease: easing.decelerate },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const slideInFromRight: Variants = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.base, ease: easing.decelerate },
  },
};

export const collapsibleHeight: Variants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: { height: "auto", opacity: 1, transition: { duration: duration.base } },
};

export const hoverLift = {
  rest: { y: 0, boxShadow: "0 1px 2px 0 rgb(15 23 42 / 0.04)" },
  hover: {
    y: -2,
    boxShadow:
      "0 10px 15px -3px rgb(15 23 42 / 0.08), 0 4px 6px -4px rgb(15 23 42 / 0.06)",
    transition: { duration: duration.fast, ease: easing.standard },
  },
};

/**
 * Strips transform-based motion down to a plain opacity fade for users with
 * `prefers-reduced-motion` or the in-app reduced-motion preference enabled.
 */
export function withMotionPreference(variants: Variants, reducedMotion: boolean): Variants {
  if (!reducedMotion) return variants;

  const stripped: Record<string, { opacity: number; transition: object }> = {};
  for (const key of Object.keys(variants)) {
    const state = variants[key];
    if (typeof state === "object" && state !== null) {
      const { opacity, transition } = state as Record<string, unknown>;
      stripped[key] = {
        opacity: typeof opacity === "number" ? opacity : 1,
        transition: (transition as object) ?? { duration: motionTokens.duration.fast },
      };
    }
  }
  return stripped as Variants;
}

export const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: duration.base, ease: easing.standard },
};
