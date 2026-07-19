# Changelog

All notable changes to this project are documented in this file. Format loosely follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.1.0] — Unreleased

### Added

- Initial UI foundation: design system tokens, global theme (light/dark), root/platform/marketing layouts, Sidebar, Topbar, MobileNav, Command Palette, landing page, Mission Control dashboard.
- Shared component library: `AIInsightCard`, `DataCard`, `MetricCard`, `StatusBadge`, `SectionHeader`, `EmptyState`, `ErrorState`, `OfflineBanner`, skeleton loaders — all accessibility-tested.
- Eight platform pages: Dashboard, AI Assistant, Crowd Intelligence, Smart Navigation, Transportation, Sustainability, Accessibility, Emergency Center, Settings.
- Shared domain data model (`types/domain.ts`) and typed mock service layer (`lib/services`) covering crowd, transport, facilities, incidents, volunteers, accessibility services, energy/waste/carbon, and weather.
- Full GenAI backend: Gemini client, Zod-validated structured-output contract, prompt-injection sanitization, token-bucket rate limiter, server-side response cache, single-retry-then-fallback strategy, and 7 AI module API routes (Operational Brief, Route Optimizer, Incident Analyzer, Volunteer Planner, Sustainability Advisor, Transportation Advisor, Multilingual Assistant).
- AI Assistant page reusing the shared `AIModulePanel` + `useAIInsight` hook across all 7 modules — no duplicated fetch/render logic.
- Interactive Leaflet stadium map with CSS-based markers (no external icon assets), dynamically imported to keep it off every other route's bundle.
- Global accessibility infrastructure: `PreferencesProvider` (high contrast, reduced motion, text scale), applied via `<html>` classes and consumed app-wide.
- Test suite: 71 Vitest unit/component tests (including `jest-axe` accessibility assertions) and 4 Playwright e2e specs covering dashboard, AI Assistant, navigation, command palette, and accessibility persistence.
- Full documentation set: README, SECURITY, AI_USAGE, TESTING, ACCESSIBILITY, ARCHITECTURE, PERFORMANCE, DEPLOYMENT, CONTRIBUTING, CODE_OF_CONDUCT.
- GitHub repository hygiene: CI workflow (lint/typecheck/test/build), issue templates, PR template, Dependabot config.
- Deployment readiness: security headers, `robots.ts`/`sitemap.ts`/`manifest.ts` metadata routes, OpenGraph/Twitter metadata with `metadataBase`, custom 404/error/loading states.

### Fixed

- Bumped `next` from `14.2.5` to `14.2.35` after `npm install` flagged a disclosed vulnerability in the earlier version.
- Fixed a React Server Component boundary violation: `AIModulePanel` (a Client Component) was receiving a Lucide icon *component reference* as a prop directly from a Server Component page, which isn't serializable across that boundary and failed at build time. Resolved by passing a string icon key instead, resolved to a component internally — see `ARCHITECTURE.md` for the general pattern.
