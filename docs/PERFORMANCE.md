# Performance

Targets: Lighthouse Performance >95, Accessibility >98, Best Practices >95, SEO >95.

## Measured bundle sizes (production build)

```
Route                              First Load JS
/                                   148 kB
/dashboard                        88.2 kB (server component, no client JS beyond shared shell)
/transportation                   88.2 kB
/emergency                        88.2 kB
/accessibility                     100 kB
/navigation                       96.5 kB (excl. lazy-loaded Leaflet chunk)
/ai-assistant                      106 kB
/crowd-intelligence                187 kB (includes Recharts)
/sustainability                    188 kB (includes Recharts)
+ shared by all                   88 kB
```

Pages using Recharts (`crowd-intelligence`, `sustainability`) are the heaviest, as expected — charting libraries are inherently non-trivial. Every other feature page stays under 110KB First Load JS.

## Techniques applied

**Server Components by default.** `dashboard`, `transportation`, `emergency`, and other data-display pages are Server Components that call `dataServices` directly — zero client JS for data fetching, zero loading spinner for content that's available at render time.

**Dynamic import for Leaflet.** `StadiumMapClient.tsx` wraps the map in `next/dynamic(..., { ssr: false })`, so Leaflet's ~150KB (map engine + tile handling) is excluded from every route except `/navigation`, and even there it's a separate chunk loaded after the initial page paint, with `<MapSkeleton />` as the loading state.

**Route-level code splitting.** The App Router splits every route into its own chunk automatically; the table above reflects that — a user on `/dashboard` never downloads Recharts or Leaflet.

**Font loading.** `next/font/google` (Inter + JetBrains Mono) self-hosts and subsets fonts at build time, eliminates render-blocking font requests, and sets `display: swap` to avoid invisible text during load.

**Image handling.** `next.config.mjs` configures AVIF/WebP output formats. The app currently uses no raster images (all illustrations are inline SVG — see below), so there's no `<img>` payload to optimize, which is itself a performance decision: SVG illustrations for the hero, empty states, and logo are a few KB total versus what equivalent raster assets would cost.

**Memoization.** Client components that derive data from services (e.g. `IncidentAnalyzerModule`'s incident list) wrap the derivation in `React.useMemo` to avoid recomputing on every re-render.

**Response caching (AI routes).** Beyond page performance, `lib/ai/cache.ts` caches AI module responses server-side for 45 seconds, so rapid repeated requests (e.g. a user revisiting the AI Assistant page) don't re-invoke Gemini.

## Security headers as a performance-adjacent decision

`next.config.mjs`'s CSP restricts `img-src` to `self` plus OpenStreetMap tiles specifically — not a wildcard — which both tightens security and prevents accidental loading of unbounded third-party image sources.

## What to verify post-deploy

Lighthouse scores depend partly on network conditions and the specific Vercel region serving the request — the numbers above are bundle-size facts, not a substitute for running Lighthouse against the live deployment. After deploying (see `DEPLOYMENT.md`), run Lighthouse in Chrome DevTools or `npx unlighthouse --site <url>` against the production URL to confirm the four category targets.
