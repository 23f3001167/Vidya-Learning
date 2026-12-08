# Vidya Learning Platform

Student learning platform separated into 3 standalone project folders (each with its own `package.json`, dependencies, and `node_modules/`):

```text
Vidya/
├── student-mobile/    # Expo / React Native student mobile app
├── student-web/       # React + Vite student web app
└── backend/           # NestJS 11 + Fastify 5 API & PostgreSQL engine (db/)
```

## Quick Start (Full Stack)

Works on **macOS, Linux, and Windows** (Node 22.12+, native PostgreSQL):

```bash
npm start
```

This bootstraps PostgreSQL, runs migrations and seed data, starts the backend API (`http://localhost:4000`), and launches `student-mobile` Expo.

## Running Each Project Independently

### 1. `backend/`
```bash
cd backend
npm install
npm run db:migrate
npm run db:seed
npm run dev          # API on http://localhost:4000 (Swagger at /docs)
```

### 2. `student-web/`
```bash
cd student-web
npm install
npm run dev          # Vite dev server on http://localhost:5174
```

### 3. `student-mobile/`
```bash
cd student-mobile
npm install
npx expo start --lan
```

## Demo Student Login
- **Email:** `student@vidya.test`
- **Password:** `StudentDemo1!`

## Verification Commands
```bash
npm run typecheck    # Typecheck backend + student-mobile
npm test             # Run backend + student-mobile tests
npm run build        # Build backend + student-web
npm run lint         # Lint student-mobile
```
