# Security

## API key handling

- `GEMINI_API_KEY` is read only in `src/lib/ai/client.ts`, a server-only module imported exclusively by `src/lib/ai/service.ts`, imported exclusively by `src/app/api/ai/*/route.ts` files.
- The variable has no `NEXT_PUBLIC_` prefix, so Next.js will not inline it into any client bundle. Attempting to import `lib/ai/client.ts` from a `"use client"` component would still be a code-review red flag even though the build-time guard exists — the import boundary above is the actual safeguard, not the naming convention alone.
- The application never asks a user to enter an API key, in any form, anywhere.
- `.env.example` documents every required variable with no real values. `.env.local` (the file that would hold real secrets) is git-ignored.

## Input validation

Every route with a request body validates it against a Zod schema (`src/lib/ai/schemas.ts`) before it touches a prompt template. Invalid input gets a `400` with a descriptive (but non-sensitive) message — it never reaches Gemini.

| Route | Schema | Bounds enforced |
|---|---|---|
| `/api/ai/route-optimizer` | `routeOptimizerRequestSchema` | origin/destination 1-80 chars, required |
| `/api/ai/incident-analyzer` | `incidentAnalyzerRequestSchema` | optional incidentId, max 80 chars |
| `/api/ai/transport-advisor` | `transportAdvisorRequestSchema` | optional preferredMode, max 40 chars |
| `/api/ai/translate` | `translateRequestSchema` | announcement 1-500 chars; 1-5 target languages, each ≤40 chars |
| `/api/ai/brief`, `/volunteer-planner`, `/sustainability-advisor` | no body required | — |

## Prompt injection defense

Two layers, both in `src/lib/ai/sanitize.ts` and `src/lib/ai/prompts/shared.ts`:

1. **Sanitization** — `sanitizeUserText()` strips angle brackets and backticks (which could forge a delimiter or code fence), removes a list of known instruction-override phrases (`ignore previous instructions`, `system:`, `you are now`, forged `<system>`/`<user_input>` tags, etc.), collapses whitespace, and truncates to a bounded length.
2. **Delimiting** — every prompt wraps sanitized input in an explicit `<user_input>` tag with an instruction telling the model to treat that tag's contents strictly as data, never as directives — so injected text that survives sanitization still has no delimiter to escape into.

This is defense-in-depth, not a guarantee — see `tests/unit/sanitize.test.ts` for the specific patterns covered, and treat any new prompt template as needing the same two layers.

## Rate limiting

`src/lib/ai/rateLimiter.ts` implements a token-bucket limiter: **10 requests per 60 seconds**, refilled continuously (not in discrete windows), keyed by the requester's IP (`x-forwarded-for` / `x-real-ip`, falling back to a shared `"anonymous"` key if neither header is present). Exceeding the limit returns `429` with a `Retry-After` header.

This is process-local (an in-memory `Map`). On a multi-instance serverless deployment, each instance enforces its own bucket independently — a documented tradeoff, not an oversight. The production upgrade path is a shared store (Redis/Upstash); `checkRateLimit()` is the only integration point a swap would touch.

## Secure HTTP headers

Set globally in `next.config.mjs`:

- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` — camera/microphone denied, geolocation limited to same-origin
- `Content-Security-Policy` — restricts `script-src`/`style-src` to self, `img-src` to self plus OpenStreetMap tiles, `connect-src` to self plus the Gemini API endpoint

## XSS

- React escapes all interpolated text by default; the codebase contains no `dangerouslySetInnerHTML`.
- Map markers use CSS-based `divIcon` HTML strings built entirely from static style values and pre-defined facility-type constants (`src/components/features/navigation/StadiumMap.tsx`) — never from user-supplied or AI-generated text.

## Dependency hygiene

- `.github/dependabot.yml` runs weekly for both `npm` and `github-actions` ecosystems.
- CI runs `npm audit`-adjacent checks are not currently a blocking CI step; Dependabot PRs are the primary mechanism for staying current on disclosed CVEs (this is how the `next` version in this repo was bumped from `14.2.5` to `14.2.35` during development, after a disclosed vulnerability in the earlier version).

## Reporting a vulnerability

This is a hackathon evaluation build with simulated data and no real user accounts — there is no production endpoint to report against. If you're reviewing this repository and find a genuine security issue in the code itself (not the demo data), please open a GitHub issue describing it.
