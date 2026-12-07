# Local Setup (New Dev)

## Prerequisites

- Node.js 22.12+
- pnpm 8 (repo uses `pnpm@8.15.8`; `corepack enable` recommended)
- Native PostgreSQL (no Docker required for default local flow)
  - macOS: `brew install postgresql@17`
  - Linux: `sudo apt install postgresql postgresql-contrib`
  - Windows: install PostgreSQL and add `bin` to PATH (if bootstrap needs the `postgres` superuser password, set `VIDYA_PG_SUPER_PASSWORD`)

## 1) Install deps

```bash
pnpm install
```

## 2) Run the full stack (recommended)

```bash
npm start
```

This will:
- ensure Postgres is running / create the local `vidya` role+db (when possible)
- write root `.env` and `apps/student-mobile/.env(.local)`
- run DB migrations + seed
- start API + Expo (and pgweb if installed)
- print the URL board (LAN + localhost)

## 3) Run apps individually

```bash
npm run dev:api            # backend API only (needs DB + env)
npm run dev:student-web        # student web (Vite)
npm run dev:student-mobile     # student mobile (Expo)
npm run dev:admin-web      # admin web (Vite)
npm run dev:admin-mobile   # admin mobile (Expo)
```

## 4) Verify

- API health: `http://localhost:4000/health` → 200
- DB health: `http://localhost:4000/health/db` → 200
- Swagger: `http://localhost:4000/docs`

## Demo logins (seeded)

- Student: `student@vidya.test` / `StudentDemo1!`
- Admin: `admin@vidya.test` / `AdminDemo1!`

## Useful commands

```bash
npm run db:migrate
npm run db:seed
npm run db:psql
npm run lint
npm run typecheck
npm run test
npm run build
```
