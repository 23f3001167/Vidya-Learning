# Student Web Setup Guide

## Prerequisites

- Node.js 20+
- Running Vidya backend API (`http://localhost:4000` locally or a deployed URL)

## Local Setup

1. Create `.env` from the template:
   ```bash
   cp .env.example .env
   ```
   Set `VITE_API_BASE_URL` to your backend URL.
2. Install and start:
   ```bash
   npm install
   npm run dev
   ```
3. Quality checks:
   ```bash
   npm run lint
   npm run build
   ```
