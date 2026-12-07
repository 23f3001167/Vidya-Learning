# Vidya Architecture

This repository follows the monorepo blueprint (apps + backend + packages + docs) adapted to the Vidya domain.

## High-level layout

```text
vidya-learning-app/
├── apps/
│   ├── student-web/      # Student web app (React + Vite)
│   ├── student-mobile/   # Student mobile app (React Native / Expo)
│   ├── admin-web/        # Admin web dashboard (React + Vite)
│   └── admin-mobile/     # Admin mobile app (React Native / Expo)
├── backend/
│   ├── src/
│   │   ├── main.ts           # Server startup (Fastify, CORS, Swagger, validation)
│   │   ├── app.module.ts     # Root module wiring
│   │   ├── common/           # Shared helpers (pipes, filters, etc.)
│   │   ├── auth/             # JWT auth helpers/guards
│   │   ├── db/               # Postgres/pg integration
│   │   └── modules/          # Feature modules (1 folder = 1 domain)
│   │       ├── auth/
│   │       ├── students/
│   │       ├── schools/
│   │       ├── curriculum/
│   │       ├── notifications/
│   │       ├── support/      # complaints/helpdesk
│   │       ├── study-materials/
│   │       ├── admin/
│   │       └── health/
│   ├── db/                   # SQL migrations + seed (workspace package)
│   └── scripts/              # local start / db helpers
├── packages/
│   └── shared-types/         # reserved for shared TS contracts
└── docs/
```

## Data flow

- **Student clients:** `apps/student-mobile` and `apps/student-web` call the main API under `/api/v1/*` (auth, students, curriculum, notifications, support, study materials).
- **Admin clients:** `apps/admin-web` and `apps/admin-mobile` call admin routes under `/api/v1/admin/*` (and admin support endpoints) with admin auth (`x-admin-token` / admin login token as implemented).
- **Backend:** NestJS 11 + `@nestjs/platform-fastify` + Fastify 5, Zod validation, raw `pg` SQL, PostgreSQL. Swagger UI at `/docs`.

## Backend module rule

Request → Controller (validate) → Service (business logic) → DB/External API.

Do not put business logic or raw SQL in controllers.

## Frontend rule

Page (layout) → Component (UI) → Hook/Service (API call) → Store/State.

Do not scatter raw API calls inside unrelated UI components.

See also: `docs/tech-stack.md`, `docs/repo-structure.md`, `docs/api-guide.md`, `docs/setup.md`.
