# Accessibility

Target: **WCAG 2.1 AA**. Built as infrastructure, not a feature page — the `/accessibility` route is a *control panel* for platform-wide state, plus a content directory; it is not where accessibility "lives."

## Systemic preferences

`PreferencesProvider` (`src/providers/PreferencesProvider.tsx`) holds three preferences in React state, persisted to `localStorage`, and applies them by toggling classes on `<html>`:

| Preference | Class applied | Effect |
|---|---|---|
| High contrast | `.high-contrast` | Increases border/text contrast tokens (`globals.css`) |
| Reduced motion | `.motion-reduced` | Collapses all CSS transitions/animations to ~0ms; Framer Motion variants are separately stripped to opacity-only fades via `withMotionPreference()` (`lib/design-system/motion.ts`) |
| Text scale | `.text-scale-112` / `.text-scale-125` | Scales root font-size 112%/125% |

Every page reads from the same provider — there's no per-page opt-in. `tests/components/AccessibilityControls.test.tsx` asserts the toggles mutate `document.documentElement`'s class list directly, not just internal component state, specifically to catch a regression back toward "accessibility as a checkbox that does nothing."

`prefers-reduced-motion: reduce` is also respected automatically on first load, independent of the in-app toggle.

## Keyboard navigation

- Every interactive element is reachable via `Tab`, with a visible focus ring (`:focus-visible` in `globals.css`) that is never suppressed.
- A skip-to-content link (`.skip-link` in `globals.css`, rendered in `app/layout.tsx`) is the first focusable element on every page — verified in `tests/e2e/accessibility.spec.ts`.
- The Command Palette (`Ctrl/Cmd+K`) provides full keyboard-only navigation to every platform page, closing the gap for users who don't want to tab through the sidebar.
- Sidebar nav items expose single-letter shortcuts in `lib/navigation.ts` (displayed as hints in the Command Palette).

## Semantic structure

- Landmark regions: `<aside aria-label="Primary navigation">`, `<header>`, `<main id="main-content">`, `<nav aria-label="...">` throughout.
- Every `DataCard`/`AIInsightCard` widget is `role="region"` with an `aria-label` derived from its title.
- Heading hierarchy: each page has exactly one `<h1>` via `<SectionHeader as="h1">`; widget titles are `<h3>` via `CardTitle`.

## ARIA and screen reader support

- Icons are `aria-hidden="true"` everywhere they're decorative (paired with visible text) — never the sole label for an action.
- Interactive icon-only buttons (theme toggle, refresh, close) have explicit `aria-label`.
- Live regions: `OfflineBanner` uses `role="status" aria-live="polite"`; `ErrorState` uses `role="alert"`; loading grids use `aria-busy="true"`.
- Form controls (`AccessibilityControls`, module forms in AI Assistant) use `<label htmlFor>` or wrapping `<label>` — never a placeholder standing in for a label.
- Custom radio-style controls (text scale, role switcher, theme selector) use `role="radiogroup"` / `role="radio"` with `aria-checked`.

## Color contrast

- The design-token palette (`lib/design-system/tokens.ts`) was chosen for AA contrast in both themes at default state; high-contrast mode pushes border/muted-text tokens further for borderline cases (data-dense tables, chart gridlines).
- Status/risk color coding (`StatusBadge`) is never color-only — every badge pairs color with an icon and a text label.

## Motion

- `Logo`, hero illustration pulses, and page-transition variants all route through `withMotionPreference()` so reduced-motion users get opacity fades, never transform/scale animation.
- No autoplaying video or content that flashes more than 3 times/second anywhere in the app.

## Known gaps

- Full screen-reader manual testing (NVDA/VoiceOver end-to-end walkthroughs) has not been performed in this environment — automated `jest-axe` checks on individual components catch structural violations but are not a substitute for manual testing before a real production launch.
- The Leaflet map's marker popups are keyboard-focusable via Leaflet's own accessibility support, but a fully custom accessible-route list (text alternative to the map) is limited to the "All Facilities" directory below the map rather than a turn-by-turn text route.
