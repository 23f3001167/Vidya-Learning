# API Guide

## Base URLs (local)

- API: `http://localhost:4000`
- Swagger / OpenAPI UI: `http://localhost:4000/docs`
- Health: `GET /health`
- DB health: `GET /health/db`

`npm start` prints the LAN URLs (IP/hostname) for device testing.

## Auth

- **Student auth:** JWT bearer token (`Authorization: Bearer <accessToken>`).
  - Login: `POST /api/v1/auth/login`
  - Refresh: `POST /api/v1/auth/refresh`
  - Me: `GET /api/v1/auth/me`
- **Admin auth:** admin login returns an admin token used by admin clients.
  - Login: `POST /api/v1/admin/auth/login`
  - Admin routes also accept `x-admin-token` (see `.env` / backend config).

## Main route groups

- `/api/v1/auth/*` — student auth
- `/api/v1/students/*` — student profile/progress/bookmarks
- `/api/v1/curriculum/*` — classes/subjects/chapters
- `/api/v1/notifications/*` — student notifications
- `/api/v1/support/*` — complaints/helpdesk (student submit + admin list/status)
- `/api/v1/study-materials/*` / `/api/v1/admin/study-materials/*` — study materials
- `/api/v1/admin/*` — admin dashboard/students/notifications

For the exact request/response schemas, use Swagger (`/docs`) or the Postman collection in `backend/postman/`.

## Common local issue

If the frontend shows **"Unable to reach the server. Please check your network connection."**, the API is not running or the frontend is pointed at the wrong base URL. Start the backend (`npm start` or `npm run dev:api`) and confirm `GET /health` returns 200.
