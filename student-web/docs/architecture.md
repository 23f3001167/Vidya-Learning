# Vidya Student Web Architecture

Standalone **Vite + React** web application for students.

## Directory Structure

```text
student-web/
├── public/assets/     # Static images & branding assets
├── src/
│   ├── main.jsx       # Entry point mounting App
│   ├── App.jsx        # Root providers (BrowserRouter, AuthProvider)
│   ├── router/        # Route definitions (AppRouter) & auth guard (ProtectedRoute)
│   ├── pages/         # Full-page student views
│   ├── components/    # Reusable layout & learning UI components
│   ├── services/      # Axios client & domain API service modules
│   ├── hooks/         # Auth & profile React hooks
│   ├── utils/         # Pure helpers (format, avatar URL resolution, local storage)
│   ├── schemas/       # Zod form validation schemas
│   └── data/          # Static fallback curriculum metadata
└── docs/              # Architecture & local setup documentation
```

## Golden Rule

```text
Page -> Component -> Hook / Service -> Backend API
```

Pages and UI components should call `services/*` or `hooks/*` rather than making raw `axios`/`fetch` calls directly.
