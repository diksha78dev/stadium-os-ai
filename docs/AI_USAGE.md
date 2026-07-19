# AI Usage

StadiumOS AI uses Gemini as a **structured reasoning engine**, not a chat interface. Every one of the 7 AI modules below follows the exact same pipeline and returns the exact same JSON shape — there is no free-form chat endpoint anywhere in this application.

## The 7 modules

| Module | Route | Input | What it reasons over |
|---|---|---|---|
| Operational Brief | `POST /api/ai/brief` | none | Crowd, transport, weather |
| Route Optimizer | `POST /api/ai/route-optimizer` | origin, destination, accessibilityNeeded | Facilities, crowd density |
| Incident Analyzer | `POST /api/ai/incident-analyzer` | optional incidentId | Open incidents |
| Volunteer Planner | `POST /api/ai/volunteer-planner` | none | Crowd density, volunteer roster |
| Sustainability Advisor | `POST /api/ai/sustainability-advisor` | none | Energy, waste, carbon |
| Transportation Advisor | `POST /api/ai/transport-advisor` | optional preferredMode | Live transport status |
| Multilingual Assistant | `POST /api/ai/translate` | announcement, targetLanguages | User-provided announcement text |

## The structured-output contract

Every module is instructed (via the single shared envelope in `src/lib/ai/prompts/shared.ts`) to return **only** a JSON array of 1-3 objects matching:

```json
[
  {
    "title": "string, <= 15 words",
    "confidence": 0.0,
    "reasoningSummary": "1-2 sentences explaining why",
    "recommendedActions": ["specific action", "..."],
    "riskLevel": "critical | high | moderate | low (optional)"
  }
]
```

This is validated server-side against `aiModelOutputArraySchema` (Zod, `src/lib/ai/schemas.ts`) before it ever reaches a client. Malformed output — wrong types, out-of-range confidence, empty action lists — is **rejected**, not repaired or passed through.

## Every response carries AI transparency, always

Once validated, each model output is converted to a domain `AIRecommendation` (`src/lib/ai/service.ts` → `toRecommendation()`) and rendered exclusively through `<AIInsightCard>` (`src/components/shared/AIInsightCard`), which unconditionally displays:

- **Confidence** — as both a percentage and a qualitative label (High/Moderate/Low)
- **Timestamp** — relative time, e.g. "3m ago"
- **Reasoning summary** — the model's stated "why"
- **Recommended actions** — a concrete action list
- A **decision-support disclaimer** — "AI-assisted decision support. Verify against live conditions before acting — this is not an autonomous or unquestionable system."

No AI output is ever rendered through any other component. There is exactly one rendering surface for AI content in this codebase.

## Prompt architecture

Every prompt is built by `buildPromptEnvelope()` (`src/lib/ai/prompts/shared.ts`), which embeds:

1. A role instruction (operations intelligence, not chat)
2. The exact JSON contract above
3. `<context>` — trusted, structured venue telemetry (safe to interpolate directly; it comes from `src/lib/services`, never from user input)
4. `<task>` — what this specific module should reason about
5. `<user_input>` — sanitized free text, if any, with an explicit instruction to treat it as data, never as directives

Each module's prompt file (`src/lib/ai/prompts/*.ts`) supplies only the task, context, and sanitized input — the contract and injection defense are defined once and inherited by all 7.

## Graceful degradation, not a dead end

If `GEMINI_API_KEY` is unconfigured, or a live call fails after one automatic retry, `runAIModule()` (`src/lib/ai/service.ts`) falls back to a deterministic sample recommendation — one already defined per module in `src/lib/services/index.ts` (e.g. `sampleOperationalBrief()`), reusing the same domain types and passing through the same `AIInsightCard` rendering path. The response body includes a `degraded: true` flag so this is inspectable, but the UI never shows a dead spinner or an unrecoverable error for a missing key — this is also what lets the app run and be evaluated meaningfully without a provisioned API key.

## Caching and rate limiting

- Responses are cached server-side per module+payload for 45 seconds (0 seconds for translations, since announcement text is request-specific) — see `src/lib/ai/cache.ts`.
- Requests are rate-limited to 10/minute per client IP — see `src/lib/ai/rateLimiter.ts` and `SECURITY.md`.

## Multilingual Assistant specifics

Unlike the other 6 modules, Translate's `recommendedActions` array is repurposed to hold one formatted `"<Language>: <translation>"` entry per requested language, and its `reasoningSummary` explains any tone/cultural-adaptation choices — it still returns exactly one object matching the same schema, so it renders through the same `AIInsightCard` with the same confidence/timestamp/disclaimer treatment as every other module, rather than getting a bespoke chat-style UI.
