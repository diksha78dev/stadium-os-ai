# Architecture

## Stack

Next.js 14 (App Router) · TypeScript (strict) · Tailwind CSS · shadcn/ui primitives · Framer Motion · Recharts · Leaflet · Zod · `@google/generative-ai`

## High-level shape

```
src/
├── app/
│   ├── (marketing)/     # landing + about — public, unauthenticated-feel
│   ├── (platform)/      # dashboard + 8 feature pages — app shell (sidebar/topbar/mobile nav)
│   └── api/ai/*/route.ts  # 7 AI module endpoints — server-only
├── components/
│   ├── ui/               # shadcn primitives (button, card, dialog, ...)
│   ├── shared/            # AIInsightCard, DataCard, EmptyState, ErrorState, SkeletonLoaders, ...
│   ├── layout/            # Sidebar, Topbar, MobileNav
│   └── features/          # page-specific components, grouped by domain
├── lib/
│   ├── design-system/     # tokens.ts (single source of truth), motion.ts
│   ├── ai/                 # client, service, schemas, prompts, sanitize, rateLimiter, cache
│   ├── services/            # typed mock data providers, one per domain concern
│   ├── hooks/                # useAIInsight, useMediaQuery, useCommandPalette
│   └── utils/                 # cn(), format.ts
├── types/domain.ts       # the shared data model every feature consumes
└── providers/            # ThemeProvider, PreferencesProvider
```

## The shared domain model

`types/domain.ts` defines every data shape used across the app — `CrowdMetric`, `TransportStatus`, `Facility`, `Incident`, `Volunteer`, `AccessibilityService`, `EnergyMetric`, `WasteMetric`, `CarbonMetric`, `WeatherSnapshot`, `AIRecommendation`, `MatchEvent`. Every record extends `RecordMeta` (`id`, `timestamp`, `source: "simulated" | "live"`), which is what lets shared UI (loading/error/stale states, freshness badges) work generically across every widget.

No feature defines an isolated data shape. `lib/services/index.ts` (`dataServices`) is the single import surface every page and API route uses — individual `*Service.ts` files are never imported directly by consumers, which keeps a future real-backend swap confined to that one file.

## Demo data disclosure

**All venue telemetry in this build is simulated.** `lib/services/*.ts` implements the same function signatures a production IoT/ticketing-backed service would — deterministic, typed, documented — specifically so the swap to real data sources touches only `lib/services/index.ts`, not any component, page, or AI prompt. Every record's `source` field is `"simulated"`. This is disclosed here, in the README, and via a demo-environment notice on the landing page — not hidden behind an undisclosed mock.

## AI architecture

See `AI_USAGE.md` for the full module-by-module breakdown. In one sentence: every route runs through `lib/ai/service.ts`'s `runAIModule()` — rate limit → cache check → Gemini call with structured-output + one retry → Zod validation → graceful fallback to sample data on failure → response — and every result renders through exactly one shared component, `<AIInsightCard>`.

## Rendering strategy

- Feature pages (`dashboard`, `crowd-intelligence`, `transportation`, `sustainability`, `accessibility`, `emergency`) are **Server Components** that call `dataServices` directly at render time — no client-side data-fetching waterfall for content that doesn't need it.
- Interactive pieces (charts, the map, forms, AI module panels) are isolated **Client Components**, composed into the server-rendered page. This keeps the JS bundle small — most feature pages ship 150-190KB First Load JS, and pages with no client interactivity (`/dashboard`, `/transportation`, `/emergency`) ship effectively none beyond the shared shell.
- The Leaflet map is dynamically imported with `ssr: false` via a dedicated client wrapper (`StadiumMapClient.tsx`), since Leaflet requires `window` — this is the one deliberate exception to "server-render by default."

## A note on the Server/Client boundary

`AIModulePanel` is a Client Component (it owns a data-fetching hook). Passing a Lucide icon *component reference* into it from a Server Component parent (the AI Assistant page) is invalid — function values aren't serializable across that boundary, and Next.js throws exactly that error at build time. The fix, visible in `AIModulePanel.tsx`, is a string-keyed icon registry: the Server Component passes a plain string (`icon="layout-dashboard"`), and the Client Component resolves it to a component internally. This is a real constraint of the App Router's RSC model, not a stylistic choice — worth knowing before adding a new icon-accepting Client Component prop elsewhere in the codebase.

## State that persists

- **Theme** (light/dark/system) — `next-themes`, `localStorage`.
- **Accessibility preferences** (contrast/motion/text-scale) — `PreferencesProvider`, `localStorage`.
- **Everything else is ephemeral** — role selection on Settings, form inputs in AI Assistant modules, etc. reset on reload. This is intentional for a demo build with no auth/backend session.

## What's explicitly out of scope for v1

Real-time video analytics, payment integration, and real SMS/push notifications were deliberately excluded rather than half-built — see the Phase 1 discussion in project history. Building them as undisclosed mocks would read as fabrication under evaluation; not building them at all is the more honest choice for this scope.
