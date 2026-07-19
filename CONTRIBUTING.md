# Contributing to StadiumOS AI

## Getting started

```bash
git clone <repo-url>
cd stadiumos-ai
npm install
cp .env.example .env.local   # optional — see AI_USAGE.md for fallback behavior without a key
npm run dev
```

## Before opening a PR

Run the same checks CI runs:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

All four must pass. `npm run test:e2e` is encouraged for changes touching navigation, the AI Assistant page, or accessibility preferences, but requires `npx playwright install` once locally.

## Code conventions

- **TypeScript strict mode** — no `any` without a documented reason; `noUncheckedIndexedAccess` is on, so array/object index access is typed as possibly-`undefined`.
- **One data shape per concern** — new domain data belongs in `src/types/domain.ts`, extending `RecordMeta`. Don't define a parallel shape inside a component or service.
- **Service layer indirection** — new mock data goes in its own `src/lib/services/<name>Service.ts`, wired into `dataServices` in `src/lib/services/index.ts`. Components and routes import from `dataServices`, never a `*Service.ts` file directly.
- **AI modules** — a new AI capability needs: a Zod request schema (if it takes input) in `lib/ai/schemas.ts`, a prompt builder in `lib/ai/prompts/<name>.ts` using `buildPromptEnvelope()`, a fallback sample in `lib/services/index.ts`, and a route in `app/api/ai/<name>/route.ts` that calls `runAIModule()`. Every AI response renders through `<AIInsightCard>` — don't build a second rendering path.
- **Design tokens** — colors, spacing, radii, shadows, and type scale come from `lib/design-system/tokens.ts` / the matching Tailwind classes. Don't hardcode a hex value or an arbitrary `px` spacing in a component.
- **Accessibility** — every interactive element needs a visible focus state (inherited by default from `globals.css` — don't override `:focus-visible` away) and an accessible name (visible text, `aria-label`, or `<label>`). New animated content should route through `withMotionPreference()` or check `usePreferences().reducedMotion`.

## Commit messages

Conventional, imperative mood: `feat: add volunteer redeployment threshold config`, `fix: correct rate limiter refill math`, `docs: update AI_USAGE for translate module`. Not strictly enforced by tooling in this build, but keeps `CHANGELOG.md` easy to maintain by hand.

## Reporting bugs / requesting features

Use the issue templates under `.github/ISSUE_TEMPLATE/`.
