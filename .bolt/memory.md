# Project memory

## Product intent & audience

- DraftMaster: web app for managing fantasy football drafts, including importing historical league data from ESPN.
- Backend: Supabase (auth/data).
- ESPN integration: imports league history via ESPN's public APIs; supports both public leagues and private leagues (credentials handled at runtime, never stored in memory).

## Brand personality & voice

- Not yet established.

## Visual design & UX direction

- Import flow includes an "Import History" modal with a "Private league (requires credentials)" option that users can leave unchecked for public leagues.
- Already-imported seasons should remain viewable in-app without re-authenticating with ESPN.

## Decisions, constraints & rationale

- Framework: Vite + React; Vite root is `./app`, but `.env` lives at the project root.
- Fixed blank-page crash: Supabase client threw when env vars were missing because Vite only reads `.env` from its root; resolved by setting Vite's `envDir` to the project root.
- App relies on Supabase URL/key environment variables; missing vars fail fast with an explicit error rather than silently degrading.
- Secrets stay in `.env` (root); never hardcoded or stored in memory.
- ESPN historical import depends on ESPN's own access settings: private league history can only be made public by the League Manager via ESPN's website settings — the app cannot bypass this. Some older seasons may remain credential-gated regardless.

## Open questions & assumptions

- Assumed the `envDir` fix fully resolves preview rendering; user confirmation pending if blank page persists.
- Whether older ESPN seasons can be imported without credentials depends on ESPN's historical data exposure; unverified per-league.
- Product branding and design direction remain undefined.