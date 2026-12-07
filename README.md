# vidya-learning-app

Student learning platform monorepo: Expo mobile app + React web apps + NestJS (Fastify) API on Postgres.

## Monorepo layout (blueprint-aligned)

```text
vidya-learning-app/
├── apps/                             # User-facing client applications
│   ├── student-web/                  # Student web app (React + Vite)
│   ├── student-mobile/               # Student mobile app (React Native / Expo)
│   ├── admin-web/                    # Admin dashboard (React + Vite)
│   └── admin-mobile/                 # Admin mobile app (React Native / Expo)
├── backend/                          # Unified API server (NestJS + Fastify)
│   ├── src/                          # main.ts, app.module.ts, common/, modules/, auth/, db/
│   ├── db/                           # SQL migrations + seed (workspace: @vidya/db)
│   └── scripts/                      # local start/db helper scripts
├── packages/                         # Shared code (reserved / future)
│   └── shared-types/                 # Shared TypeScript types/contracts placeholder
├── docs/                             # Onboarding & architecture guides
├── .env.example                      # Template of required env variables (NO secrets)
├── docker-compose.yml                # Local Postgres + API + web stack
├── package.json                      # Root scripts: start, dev, lint, typecheck, test, build
└── README.md
```

## Features

- Student app: **Home**, **Learn**, **Profile**, **Notifications** (plus tasks/progress/curriculum flows)
- Admin: dashboard, students, notifications, support desk, study materials
- API: JWT auth, Zod validation, raw `pg` SQL, Swagger at `/docs`

More: [docs/architecture.md](docs/architecture.md), [docs/api-guide.md](docs/api-guide.md), [docs/setup.md](docs/setup.md), [docs/tech-stack.md](docs/tech-stack.md), [docs/repo-structure.md](docs/repo-structure.md)

## Stack

Expo + React Native · NestJS on Fastify · Postgres + raw SQL (`pg`) · pnpm workspaces + turbo

## Run locally (single command)

Works on **macOS, Linux, and Windows** (Node 22.12+, pnpm 8, native PostgreSQL — no Docker).

```bash
npm start              # full stack: Postgres + migrate/seed + API + Expo + pgweb
npm run start:app      # student Expo only (uses API URL from existing .env)
```

`npm start` auto-detects your Wi‑Fi IP, runs migrate + seed (with status steps), writes `.env` + `apps/student-mobile/.env` / `.env.local`, and prints a URL board (LAN IP + localhost) for App / API / Docs / Database / DB UI. The Expo terminal stays interactive (QR + `i` / `a` / `w` / `r`).

**Postgres (one-time):**
- macOS: `brew install postgresql@17` (also auto-installed by `npm start` when Homebrew is present)
- Linux: `sudo apt install postgresql postgresql-contrib` (or distro equivalent)
- Windows: [PostgreSQL installer](https://www.postgresql.org/download/windows/) — add `bin` to PATH. If bootstrap needs the `postgres` superuser password, set `VIDYA_PG_SUPER_PASSWORD`.

```bash
npm run db:psql     # interactive psql on this machine
```

Login: `student@vidya.test` / `StudentDemo1!`

On Apple networks, share URLs often use `YourMac.local` (Bonjour) so teammates never type an IP.

## Tests

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Env

`npm start` writes `.env` with your LAN IP. See `.env.example`.

## License

[MIT](LICENSE)
