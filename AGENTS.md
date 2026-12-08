This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Locked Tech Stack

- Mobile apps use Expo + React Native with Expo Router.
- Approved React Native styling/UI options are NativeWind, React Native Paper, Tamagui, UI Kitten, Restyle, Gluestack UI, Dripsy, and Unistyles.
- Backend uses **NestJS v11** with `@nestjs/platform-fastify` and `fastify` v5.
- Backend data/auth/docs stack is PostgreSQL with **raw `pg` SQL** (no ORM), Zod, JWT, CORS, Swagger/OpenAPI, and bcrypt.
- Student-only product surface (no admin app / admin API routes).
- Local default: `npm start` → `node backend/scripts/start.mjs` (cross-platform macOS/Linux/Windows, **native Postgres**, no Docker). Full stack: migrate/seed + pgweb + API + student Expo. App only: `npm run start:app`. CLI: `npm run db:psql`.
- Do not reintroduce Prisma, Prisma Studio, or another ORM unless the architecture is intentionally changed.
- Repository layout consists of 3 standalone project folders (`student-mobile/`, `student-web/`, `backend/`), each managing its own `package.json` and `node_modules/`.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Local Development

- Default: `npm start` — full stack: native Postgres (LAN), migrate/seed with status, URL board (App/API/DB + LAN IP), pgweb `:8083`, Nest API `:4000`, interactive Expo `--lan`. App only: `npm run start:app`. Same commands on Windows, Linux, and macOS.
- Database CLI: `npm run db:psql`. DB web UI: pgweb (not Prisma Studio).
- Docker Compose (`npm run docker:up`) is optional and not used by `npm start`.
- Do not add deployment scripts or deployment platform config until deployment is explicitly reintroduced.

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build before device testing.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
- **Git & Pushing**: Work directly on `main`. When external PRs arrive, analyze the code and report findings, but **never merge any PR into `main` without the owner's explicit authorization**.
