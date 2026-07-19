# StadiumOS AI

**The operating system for world-class stadiums.** A GenAI-enabled operations intelligence platform built for FIFA World Cup 2026 — serving fans, organizers, volunteers, and stadium staff through structured, reasoned AI, not a chatbot.

[![CI](https://img.shields.io/badge/CI-lint%20%C2%B7%20typecheck%20%C2%B7%20test%20%C2%B7%20build-blue)](.github/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue)](tsconfig.json)
[![Tests](https://img.shields.io/badge/tests-71%20passing-brightgreen)](docs/TESTING.md)

---

## What this is

StadiumOS AI turns live venue conditions into structured, confidence-scored operational intelligence. Every AI-generated recommendation — whether it's a crowd prediction, a route suggestion, or an evacuation guideline — carries its **confidence level, timestamp, reasoning, and recommended actions**, and is explicitly labeled as decision support, never presented as unquestionable truth.

**This is not a chatbot wrapper.** There are 7 distinct AI modules, each with its own API route, its own prompt, and its own place in the UI — see [`AI_USAGE.md`](docs/AI_USAGE.md).

## Features

| Area | What it does |
|---|---|
| **Mission Control Dashboard** | Live crowd, transport, sustainability, and alert widgets plus an AI-generated operational brief |
| **AI Assistant** | All 7 structured AI modules in one place: Operational Brief, Route Optimizer, Incident Analyzer, Volunteer Planner, Sustainability Advisor, Transportation Advisor, Multilingual Assistant |
| **Crowd Intelligence** | Zone-level density/flow tracking with AI congestion predictions |
| **Smart Navigation** | Interactive Leaflet map — gates, medical, food, parking, accessible routes |
| **Transportation** | Metro/bus/rideshare/parking live status with AI mode recommendations |
| **Sustainability** | Energy, water, carbon, and waste metrics with AI reduction recommendations |
| **Accessibility** | Platform-wide high contrast, reduced motion, and text-scale controls — plus an on-site services directory |
| **Emergency Center** | Incident tracking, volunteer deployment, AI-assisted response guidance |

## Tech stack

Next.js 14 (App Router) · TypeScript (strict) · Tailwind CSS · shadcn/ui · Framer Motion · Recharts · Leaflet · Zod · Gemini (`@google/generative-ai`) · Vitest + React Testing Library + jest-axe · Playwright

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — see below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Required | Default | Notes |
|---|---|---|---|
| `GEMINI_API_KEY` | No | — | Without it, every AI module gracefully falls back to deterministic sample data (`degraded: true` in the response) — the app is fully functional and evaluable without a key. |
| `GEMINI_MODEL` | No | `gemini-1.5-flash` | |
| `NEXT_PUBLIC_SITE_URL` | Recommended | `https://stadiumos.ai` | Used for OpenGraph/sitemap URL resolution. |

Full reference: [`.env.example`](.env.example).

## Scripts

```bash
npm run dev          # start dev server
npm run build         # production build
npm run start          # serve the production build
npm run lint            # ESLint
npm run typecheck        # tsc --noEmit
npm run test               # Vitest (unit + component)
npm run test:watch          # Vitest watch mode
npm run test:e2e              # Playwright (requires: npx playwright install)
```

## Testing

71 Vitest tests (unit + component, including `jest-axe` accessibility assertions on every interactive shared component) and 4 Playwright e2e specs covering the dashboard, AI Assistant, navigation + command palette, and accessibility-preference persistence. See [`TESTING.md`](docs/TESTING.md) for the full breakdown and rationale.

## Accessibility

Built to WCAG 2.1 AA from the layout up: systemic high-contrast/reduced-motion/text-scale preferences (not a per-page checkbox), full keyboard navigation including a command palette, semantic landmarks throughout, and never color-only status indicators. See [`ACCESSIBILITY.md`](docs/ACCESSIBILITY.md).

## Security

API keys are server-only and never exposed to the client. Every AI route validates its input with Zod, sanitizes free text against prompt injection, rate-limits to 10 requests/minute/IP, and sets a restrictive CSP. See [`SECURITY.md`](docs/SECURITY.md).

## Architecture

Server Components by default, with interactive pieces isolated as Client Components. One shared domain data model (`types/domain.ts`) and one typed mock service layer power every page and every AI prompt — see [`ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full breakdown, including a documented React Server Component boundary constraint worth knowing about before extending the AI Assistant page.

## Performance

Server-rendered data pages ship near-zero client JS; the Leaflet map is dynamically imported off every route except Smart Navigation; fonts are self-hosted and subset at build time. See [`PERFORMANCE.md`](docs/PERFORMANCE.md).

## Deployment

Deploys to Vercel with zero configuration. See [`DEPLOYMENT.md`](docs/DEPLOYMENT.md).

## Demo data disclosure

All venue telemetry (crowd density, transport status, incidents, energy/waste metrics, etc.) is simulated — clearly marked `source: "simulated"` in every record and disclosed on the landing page. The service layer implements the same interface a production IoT/ticketing-backed system would, so swapping in real data touches exactly one file (`lib/services/index.ts`). See [`ARCHITECTURE.md`](docs/ARCHITECTURE.md#demo-data-disclosure).

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE)

---

Built for the Hack2Skill PromptWars Challenge 4.
