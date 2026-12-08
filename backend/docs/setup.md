# Backend Setup Guide

## Prerequisites

- Node.js 20+ (Node 22 recommended)
- PostgreSQL 14–17 running locally

## First-Time Local Setup

1. Create `.env` from the template:
   ```bash
   cp .env.example .env
   ```
2. Ensure PostgreSQL has the `vidya` role and `vidya` database matching `.env`:
   ```sql
   CREATE USER vidya WITH PASSWORD 'vidya' CREATEDB;
   CREATE DATABASE vidya OWNER vidya;
   ```
3. Install dependencies, migrate schema, and seed demo data:
   ```bash
   npm install
   npm run db:migrate
   npm run db:seed
   ```
4. Start development server:
   ```bash
   npm run dev
   ```
   Verify `GET http://127.0.0.1:4000/health/db` returns `{"status":"ok","database":"up"}`.

## Quality Checks

```bash
npm run typecheck
npm test
npm run build
```
