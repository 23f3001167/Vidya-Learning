# Vidya API Guide

## Swagger / OpenAPI Docs

When running locally (`npm run dev` or `npm start`), interactive API documentation is served at:

- Swagger UI: `http://localhost:4000/docs`
- OpenAPI JSON: `http://localhost:4000/docs-json`

## Authentication Flow

1. **Login**: `POST /api/v1/auth/login` with provisioned student credentials (`student@vidya.test` / `StudentDemo1!` after seeding).
2. **Access Token**: Include `Authorization: Bearer <accessToken>` on protected routes (default TTL `15m`).
3. **Refresh Token**: Rotate expired access tokens via `POST /api/v1/auth/refresh` (default TTL `30d`).
4. **Logout**: Revoke refresh session via `POST /api/v1/auth/logout`.

## Postman Collection

Import [`postman/Vidya-API.postman_collection.json`](../postman/Vidya-API.postman_collection.json) and globals from `postman/globals/` to test Health, Auth, Students, Schools, Curriculum, and Notifications endpoints.
