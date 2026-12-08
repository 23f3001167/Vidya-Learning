# Vidya Student Mobile Architecture

Standalone **Expo + React Native** mobile application for students.

## Directory Structure

```text
student-mobile/
├── assets/            # App icons, splash screen, branding & subject images
├── src/
│   ├── navigation/    # Stack/tab navigators (`RootNavigator.tsx`)
│   ├── screens/       # Full mobile screens (Login, Dashboard, Courses, Reader, Profile, etc.)
│   ├── components/    # Reusable UI blocks grouped by domain (`common`, `curriculum`, `home`, `navigation`)
│   ├── services/      # Axios API client & domain service wrappers
│   ├── api-client/    # Typed request/response API endpoints & URL resolver
│   ├── store/         # Redux Toolkit store, selectors & domain slices
│   ├── hooks/         # Auth & learning progress hooks
│   ├── utils/         # Pure client helpers
│   ├── constants/     # Colors & spacing tokens
│   ├── data/          # Static fallback curriculum & notification data
│   └── types/         # TypeScript domain & API interfaces
├── test/              # Automated unit tests (`tsx --test`)
└── docs/              # Architecture & local setup documentation
```

## Golden Rule

```text
Screen -> Component -> Hook / Service -> Redux Store / Backend API
```

Screens and reusable UI components must not issue raw `fetch`/`axios` calls directly; API traffic goes through `src/services/` and `src/api-client/`.
