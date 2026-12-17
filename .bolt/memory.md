# Project memory

## Product intent & audience

- DraftMaster: web app for managing fantasy football drafts, including importing historical league data from ESPN.
- Backend: Supabase (auth/data).
- ESPN integration: imports league history via ESPN's public APIs; supports public leagues and private leagues (credentials handled at runtime, never stored in memory).

## Brand personality & voice

- Not yet established.

## Visual design & UX direction

- Import flow includes an "Import History" modal with a "Private league (requires credentials)" option; unchecked for public leagues.
- Already-imported seasons remain viewable in-app without re-authenticating with ESPN.

## Decisions, constraints & rationale

- Framework: Vite + React; Vite root is `./app`, but `.env` lives at the project root; `envDir` set to project root to fix a blank-page crash from missing Supabase env vars.
- App relies on Supabase URL/key environment variables; missing vars fail fast with an explicit error rather than silently degrading.
- Secrets stay in `.env` (root); never hardcoded or stored in memory.
- ESPN gates historical-season access per season: the "Make League Viewable to Public" setting is stored independently for each season, and completed seasons are generally read-only. Making the current season public does not expose prior years. Each older season must be made public via ESPN's website settings by the League Manager; if not, it can only be imported once using the user's own ESPN cookies (used per-request only, never stored). No legitimate API bypass exists; alternatives are ESPN support or manual data entry.

## Open questions & assumptions

- Assumed the `envDir` fix fully resolves preview rendering; user confirmation pending if blank page persists.
- Per-season ESPN exposure settings vary by league/season; unverified in general. User has confirmed a case (2027 public, 2024 private) consistent with per-season gating.
- Product branding and design direction remain undefined.