# Testing Strategy

StadiumOS AI tests at three layers, each chosen for a specific kind of confidence rather than for coverage-percentage theater.

## 1. Unit tests (Vitest) — `tests/unit/`

Highest ROI, cheapest to write and run. Cover:

| Area | File | What it proves |
|---|---|---|
| Formatting utilities | `format.test.ts` | Relative time, confidence labels, percent/number formatting are correct at boundary values |
| Prompt sanitization | `sanitize.test.ts` | Injection phrases, forged XML delimiters, and oversized input are neutralized before reaching a prompt |
| Rate limiter | `rateLimiter.test.ts` | Token bucket allows up to the limit, blocks over it, refills over time, and tracks keys independently |
| Response cache | `cache.test.ts` | Values are retrievable before TTL and gone after it; cache keys are stable per module+payload |
| Zod schemas | `schemas.test.ts` | The AI structured-output contract rejects out-of-range confidence, empty action lists, and invalid risk levels; request schemas enforce required fields and array bounds |
| Recommendation adapter | `adapters.test.ts` | Domain `AIRecommendation` → `AIModelOutput` strips metadata without losing content |
| Mock services | `services.test.ts` | Every domain service returns data within its declared bounds (0-100% density, non-negative ETAs); every module's fallback sample has a valid confidence and non-empty actions |

Run: `npm run test` (single pass) or `npm run test:watch`.

## 2. Component tests (Vitest + React Testing Library + jest-axe) — `tests/components/`

Cover interactive components and run an accessibility assertion (`jest-axe`) on every one:

- **`AIInsightCard`** — renders title, confidence, reasoning, actions; always renders the decision-support disclaimer; risk badge is conditional; zero axe violations.
- **`StatusBadge`** — correct label per risk level; zero axe violations.
- **`EmptyState` / `ErrorState`** — retry callbacks fire; `ErrorState` exposes `role="alert"`; zero axe violations.
- **`AccessibilityControls`** — toggling high contrast / reduced motion / text scale actually mutates `document.documentElement`'s class list (not just internal state) — this is the test that proves accessibility preferences are systemic, not decorative.

jsdom doesn't implement `matchMedia`; `tests/setup.ts` stubs it so `PreferencesProvider` and `useMediaQuery` render without crashing.

## 3. End-to-end tests (Playwright) — `tests/e2e/`

Three critical-path flows, run against a production build (`webServer` in `playwright.config.ts` runs `next build && next start`), across desktop Chrome and a mobile viewport (iPhone 13):

1. **Dashboard loads** → metrics render → AI Operational Brief renders with its transparency disclosure → sidebar navigation reaches Crowd Intelligence.
2. **AI Assistant** → all 7 modules render as distinct panels (explicitly asserts *no* chat input exists, to catch any regression toward a chatbot pattern) → Operational Brief resolves to a rendered insight → Route Optimizer requires input before generating.
3. **Smart Navigation + Command Palette** → map and facility directory render → `Ctrl+K` opens the palette, navigates, and `Escape` closes it.
4. **Accessibility** → high contrast mode persists across a client-side navigation → skip link is the first tab stop.

Run: `npm run test:e2e` (requires `npx playwright install` once, to fetch browser binaries).

## What's intentionally not covered

- **Visual regression** — out of scope for this build; the design system's token-based approach (single source of truth in `lib/design-system/tokens.ts`) reduces the surface area where visual drift can hide.
- **Load/performance testing of the AI routes** — the rate limiter and cache are unit-tested directly instead of load-tested end-to-end, since the in-memory implementation's behavior under concurrency is fully determined by the token-bucket math being tested.
- **Real Gemini API calls in CI** — tests never call the live Gemini API. `AIGenerationError` is thrown deterministically when `GEMINI_API_KEY` is unset, which is exactly CI's environment, so route handlers naturally exercise their fallback path in end-to-end tests without any mocking required.

## CI enforcement

`.github/workflows/ci.yml` runs `lint` → `typecheck` → `test` → `build` on every push and pull request. A red build blocks merge. Playwright e2e runs are not currently wired into the default CI job (browser binary download adds several minutes); see `TESTING.md` update note in that workflow file for the opt-in job.
