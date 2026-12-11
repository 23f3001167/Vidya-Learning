# Contributing to Vidya Learning

## Branching

- `main` is protected and only updated through pull requests.
- Use short-lived branches:
  - `feat/<area>-<short-name>` — new features
  - `fix/<area>-<short-name>` — bug fixes
  - `docs/<short-name>` — documentation only

## Before opening a PR

Run the checks for the area you changed:

```bash
# backend
cd backend && npm run typecheck && npm test

# student-web
cd student-web && npm run lint && npm run build

# student-mobile
cd student-mobile && npm run typecheck && npm test && npm run lint

# admin-mobile
cd admin-mobile && npm run typecheck && npm run lint
```

Guidelines:

- Keep changes inside the relevant app folder.
- Do not commit `.env`, credentials, `node_modules/`, build output, or database dumps.
- Add a database migration when changing the schema (`backend/db/migrations/NNN_name.sql`); keep it idempotent.
- Update `.env.example` when adding a new environment variable.
- Update the README when behaviour or setup changes.
- Match the existing folder structure: `Request → Controller → Service → DbService` in the backend.

## Pull requests

1. Push your branch and open a PR against `main`.
2. Fill in the PR template: summary, area changed, how it was tested, screenshots for UI changes.
3. Make sure the matching CI workflow passes.
4. The owner reviews and merges. Do not merge your own PR.

If a CI failure looks unrelated to your change, mention it in the PR instead of disabling checks.
