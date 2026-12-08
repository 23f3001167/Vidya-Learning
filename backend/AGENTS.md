# Backend Rules (`backend/`)

This is the standalone **NestJS v11** backend API for Vidya (`student-only`).

## Locked Tech Stack

- Framework: **NestJS v11** with `@nestjs/platform-fastify` and `fastify` v5.
- Database & Auth: PostgreSQL with **raw `pg` SQL** (no ORM), Zod, JWT, CORS, Swagger/OpenAPI, and bcrypt.
- Do not reintroduce Prisma, Prisma Studio, or another ORM unless the architecture is intentionally changed.
- Student-only product surface (no admin app / admin API routes).
- Standalone project folder: manages its own `package.json`, `package-lock.json`, `node_modules/`, `.env`, `.gitignore`, and `Dockerfile`.
- Structure follows `src/modules/<feature>/` (`*.module.ts`, `*.controller.ts`, `*.service.ts`, `dto/*.schemas.ts`), `db/migrations/`, `db/seeds/`, `test/`, and `docs/`.
- **Golden Rule**: `Request -> Controller -> Service -> DbService`. Never put business logic or raw SQL queries inside controllers.

## Commands

```bash
npm run dev         # start NestJS API in watch mode
npm run build       # compile TypeScript to dist/
npm start           # run compiled dist/main.js
npm run typecheck   # tsc typecheck (src + db)
npm test            # run vitest suite
npm run db:migrate  # apply PostgreSQL migrations
npm run db:seed     # seed sample student/school/curriculum data
npm run db:psql     # open PostgreSQL CLI
npm run db:web      # open pgweb UI (:8083)
npm run stack       # full local stack (native Postgres, migrate/seed, pgweb, API :4000, Expo --lan)
```

Run `npm run typecheck` and `npm test` before declaring any backend task done.

## Git & Pushing

- Work directly on `main`. When external PRs arrive, analyze the code and report findings, but **never merge any PR into `main` without the owner's explicit authorization**.
