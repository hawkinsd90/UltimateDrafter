# Project memory

## Product intent & audience

- DraftMaster: web app for managing fantasy football drafts, including importing historical league data from ESPN.
- Backend: Supabase (auth/data).
- ESPN integration: imports league history via ESPN's public APIs; supports public leagues and private leagues (credentials handled at runtime, never stored in memory).

## Brand personality & voice

- Not yet established.

## Visual design & UX direction

- Import flow includes an "Import History" modal with a "Private league (requires credentials)" option; unchecked for public leagues.
- Already-imported seasons should remain viewable in-app without re-authenticating with ESPN.

## Decisions, constraints & rationale

- Framework: Vite + React; Vite root is `./app`, but `.env` lives at the project root; `envDir` set to project root to fix a blank-page crash from missing Supabase env vars.
- App relies on Supabase URL/key environment variables; missing vars fail fast with an explicit error rather than silently degrading.
- Secrets stay in `.env` (root); never hardcoded or stored in memory.
- ESPN gates historical-season access per season: making the current league public does not expose prior years' API data. Each older season must be made public by the League Manager via ESPN's website settings; if unavailable, those seasons can only be imported once with the user's own credentials. DraftMaster cannot safely bypass this.

## Open questions & assumptions

- Assumed the `envDir` fix fully resolves preview rendering; user confirmation pending if blank page persists.
- Whether a given historical ESPN season can be imported anonymously depends on per-season exposure settings; unverified per league/season.
- User reported that a known-public league still requires credentials for previous years — consistent with per-season gating above; awaiting confirmation after user checks older-season settings.
- Product branding and design direction remain undefined.