# Vidya Admin — Organisation Mobile App

Expo / React Native admin app for **Admins / Principals**. Shares the student app's **Terracotta + Cream** design system, fonts (Manrope + Inter) and API client conventions.

## Scope (this iteration)

- **Admin signup** — registers a school/organisation and creates its first `ADMIN` account.
- **Admin signin** — email/password login, rotating refresh tokens, persisted session.
- **Admin dashboard** — organisation snapshot with placeholders for student/faculty/result/announcement actions (next iterations).

## Run

```bash
npm install
cp .env.example .env   # EXPO_PUBLIC_API_URL=http://localhost:4000
npm run web            # Expo web
npm start              # Expo Go / dev build
npm run typecheck
npm test               # auth/session regression tests
npm run lint
```

API: `/api/v1/admin/auth/{signup,login,refresh,logout,me}` (see `backend/docs/api-guide.md`).

Demo principal (after `npm run db:seed` in `backend/`): `principal@vidya.test` / `PrincipalDemo1!`.

## Structure

The app source is split into a UI layer (`frontend/`) and a data/API layer
(`backend/`), so screens never talk to axios or Redux directly.

```
App.tsx                             fonts, phone frame, providers

src/frontend/                       presentation only
  navigation/RootNavigator.tsx      auth-gated stack
  navigation/types.ts               screen param list
  screens/                          login, signup, dashboard
  components/                       BrandMark, FormField
  constants/colors.ts               design tokens

src/backend/                        data, state and API access
  api/apiClient.ts                  axios instance + token refresh + endpoints
  hooks/useAdminAuth.tsx            auth context consumed by screens
  store/index.ts                    Redux Toolkit store
  store/slices/adminAuthSlice.ts    session, profile and status state
  types/auth.ts                     request/response types shared with the API

assets/                             logo and static files
```

Rule of thumb: add UI to `frontend/`, add requests/state/types to `backend/`.
A new screen imports `useAdminAuth` (or a future hook) and never calls the API
client directly.

