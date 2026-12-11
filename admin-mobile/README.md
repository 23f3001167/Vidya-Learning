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
npm run lint
```

API: `/api/v1/admin/auth/{signup,login,refresh,logout,me}` (see `backend/docs/api-guide.md`).

Demo principal (after `npm run db:seed` in `backend/`): `principal@vidya.test` / `PrincipalDemo1!`.

## Structure

```
App.tsx                        fonts, phone frame, providers
src/navigation/RootNavigator   auth-gated stack
src/screens                    login, signup, dashboard
src/components                 BrandMark, FormField
src/services/apiClient.ts      axios + token refresh + API helpers
src/store                      Redux Toolkit adminAuth slice
src/hooks/useAdminAuth.tsx     auth context for screens
src/constants/colors.ts        shared design tokens
```
