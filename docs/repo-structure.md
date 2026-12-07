# Repo Structure

```text
vidya-learning-app/
├── apps/                             # User-facing client applications
│   ├── student-web/                  # Student web app (React + Vite)
│   │   └── src/
│   │       ├── pages/                # Landing, Login, Dashboard, Courses, Contact, etc.
│   │       ├── components/           # Layouts and shared widgets
│   │       ├── hooks/                # useAuth, useProfile
│   │       ├── services/             # API services (supportService, etc.)
│   │       └── lib/                  # api client, storage
│   ├── student-mobile/               # Student mobile app (React Native / Expo)
│   │   └── src/
│   │       ├── screens/              # Dashboard, Learn, Profile, Notifications, etc.
│   │       ├── components/           # UI components
│   │       ├── services/             # Auth, curriculum, progress, notifications
│   │       ├── store/                # Redux Toolkit slices
│   │       └── hooks/                # Reusable hooks
│   ├── admin-web/                    # Admin web dashboard (React + Vite)
│   │   └── src/                      # pages, components, services, context
│   └── admin-mobile/                 # Admin mobile app (React Native / Expo)
│
├── backend/                          # NestJS 11 + Fastify 5 API
│   ├── src/
│   │   ├── main.ts                   # Server startup
│   │   ├── app.module.ts             # Root module wiring
│   │   ├── common/                   # Shared pipes/helpers
│   │   ├── auth/                     # JWT guards/helpers
│   │   ├── db/                       # Postgres db service/module
│   │   └── modules/                  # Feature modules
│   │       ├── auth/                 # student auth
│   │       ├── students/             # profile/progress/bookmarks
│   │       ├── schools/              # schools
│   │       ├── curriculum/           # classes/subjects/chapters
│   │       ├── notifications/        # notifications
│   │       ├── support/              # complaints/helpdesk
│   │       ├── study-materials/      # study materials
│   │       ├── admin/                # admin auth + admin ops
│   │       └── health/               # /health, /health/db
│   ├── db/                           # SQL migrations + seed (@vidya/db workspace)
│   ├── scripts/                      # start.mjs, db helpers
│   └── postman/                      # Postman collections
│
├── packages/
│   └── shared-types/                 # Reserved for shared TS types/contracts
│
├── docs/                             # Architecture, setup, API guide, tech stack
├── .env.example
├── docker-compose.yml
├── package.json                      # Root scripts
├── pnpm-workspace.yaml
└── turbo.json
```
