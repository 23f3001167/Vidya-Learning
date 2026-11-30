## Vidya Architecture

The repository is organized around a shared backend with separate client applications:

```
vidya-learning-app/
│
├── student/
│   ├── mobile-frontend/   # Expo / React Native student app
│   └── web-frontend/      # Student web portal (React, Vite, CSS Modules)
│
├── admin/
│   ├── mobile-frontend/   # Admin Expo app
│   └── web-frontend/      # Admin web portal (React, Vite)
│
├── backend/               # NestJS v11 + Fastify v5 API
│   ├── db/                # PostgreSQL migrations and seeds
│   └── scripts/           # Local startup helpers
│
├── docs/
│
└── README.md
```

- **Student clients:** `student/mobile-frontend/` and `student/web-frontend/` consume the main API under `/api/v1`.
- **Admin clients:** `admin/mobile-frontend/` and `admin/web-frontend/` consume admin routes under `/api/v1/admin`.
- **Backend:** `backend/` uses NestJS with `@nestjs/platform-fastify`, Fastify v5, Swagger, JWT auth, Zod validation, raw `pg` SQL, and PostgreSQL (including support complaints desk under `/api/v1/support`).

See `docs/tech-stack.md` for the locked project stack and `docs/repo-structure.md` for the directory details.
