# Deployment

## Vercel (recommended — zero configuration)

1. Push this repository to GitHub.
2. In Vercel: **New Project** → import the repository. Framework preset (Next.js) is auto-detected.
3. Set environment variables (Project Settings → Environment Variables):

   | Variable | Required | Notes |
   |---|---|---|
   | `GEMINI_API_KEY` | No | If unset, every AI module gracefully falls back to sample data — see `AI_USAGE.md`. Set it to enable live Gemini responses. |
   | `GEMINI_MODEL` | No | Defaults to `gemini-1.5-flash`. |
   | `NEXT_PUBLIC_SITE_URL` | Recommended | Used for `metadataBase` (OpenGraph/Twitter image resolution) and `sitemap.xml`. Defaults to `https://stadiumos.ai` if unset. |

4. Deploy. No build command overrides needed — `next build` / `next start` are the defaults and are what this repo is built against.

## Local production build

```bash
npm install
npm run build
npm run start
```

Runs identically to what Vercel executes, useful for verifying a build before pushing.

## Environment variables reference

See `.env.example` for the canonical list with inline comments. Copy it to `.env.local` for local development — `.env.local` is git-ignored and never committed.

## Runtime notes

- `next build` fetches and self-hosts Inter and JetBrains Mono from Google Fonts at build time (via `next/font/google`) — the build machine needs outbound access to `fonts.googleapis.com`/`fonts.gstatic.com`. This is a one-time fetch during build, not a runtime dependency; Vercel and GitHub Actions both have unrestricted outbound access, so this only matters in network-sandboxed build environments.
- All 7 `/api/ai/*` routes declare `export const runtime = "nodejs"` explicitly (they use `crypto.randomUUID()` and the `@google/generative-ai` SDK, both of which need the Node runtime rather than the Edge runtime).
- The in-memory rate limiter and response cache (`lib/ai/rateLimiter.ts`, `lib/ai/cache.ts`) are process-local. On Vercel's serverless functions, this means rate limits and cache hits are per-instance, not globally shared — documented as an accepted tradeoff in `SECURITY.md`, with a shared store (Redis/Upstash) as the documented upgrade path if this moves beyond a demo/evaluation deployment.

## Post-deploy checklist

- [ ] Confirm `/dashboard` loads and the AI Operational Brief renders (with or without `GEMINI_API_KEY` set)
- [ ] Confirm `/api/ai/brief` returns `200` with a valid `insights` array (`curl -X POST <url>/api/ai/brief`)
- [ ] Run Lighthouse against the production URL (see `PERFORMANCE.md`)
- [ ] Verify `robots.txt` and `sitemap.xml` resolve at the deployed domain
- [ ] If `GEMINI_API_KEY` is set, confirm it does **not** appear in any client-side bundle (View Source / Network tab — it shouldn't be there, since it's never passed to a Client Component)
