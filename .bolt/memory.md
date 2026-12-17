# Project memory

## Product intent & audience

- Web app using Supabase for backend services (auth/data); details of audience not yet specified.

## Brand personality & voice

- Not yet established.

## Visual design & UX direction

- Not yet established.

## Decisions, constraints & rationale

- Framework: Vite + React; Vite root is `./app`, but `.env` lives at the project root.
- Fixed blank-page crash: Supabase client threw when env vars were missing because Vite only reads `.env` from its root; resolved by setting Vite's `envDir` to the project root.
- App relies on Supabase URL/key environment variables; missing vars fail fast with an explicit error rather than silently degrading.
- Environment/secret values are kept in `.env` and must not be hardcoded or stored in memory.

## Open questions & assumptions

- Assumed the `envDir` fix fully resolves preview rendering; user confirmation pending if blank page persists.
- Product purpose, branding, and design direction are unknown.