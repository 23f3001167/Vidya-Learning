# Student Web Rules (`student-web/`)

This is the standalone **Vite + React** student web application for Vidya.

## Stack & Structure

- Vite + React + Tailwind CSS web frontend.
- Student-only product surface (no admin routes or pages).
- Standalone project folder: manages its own `package.json`, `package-lock.json`, `node_modules/`, `.env` (see `.env.example` for `VITE_API_BASE_URL`), and `.gitignore`.
- Structure follows `src/router/`, `src/pages/`, `src/components/`, `src/services/`, `src/hooks/`, `src/utils/`, and `docs/`.
- **Golden Rule**: `Page -> Component -> Hook / Service`. Never write raw `axios`/`fetch` calls inside UI components.

## Commands

```bash
npm run dev      # start Vite dev server
npm run build    # build production bundle to dist/
npm run preview  # preview production build
npm run lint     # run ESLint
```

Run `npm run build` and `npm run lint` before declaring any web task done.

## Git & Pushing

- Work directly on `main`. When external PRs arrive, analyze the code and report findings, but **never merge any PR into `main` without the owner's explicit authorization**.
