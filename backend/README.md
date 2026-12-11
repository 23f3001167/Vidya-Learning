# @vidya/api

Standalone NestJS 11 + Fastify 5 backend API and PostgreSQL database engine for Vidya (student + admin/principal surfaces).

## Setup & Run (Standalone)

```bash
cp .env.example .env
npm install
npm run db:migrate
npm run db:seed
npm run dev          # http://localhost:4000 (Swagger at /docs)
```

Or launch full local stack (PostgreSQL + migrate + seed + API + pgweb + student-mobile Expo):
```bash
npm run stack
```

## Production Build & Start

```bash
npm run build
npm start
```

## Checks
```bash
npm run typecheck
npm test
```
