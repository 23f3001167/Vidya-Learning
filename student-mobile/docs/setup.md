# Student Mobile Setup Guide

## Prerequisites

- Node.js 20+
- Running Vidya backend API (`http://localhost:4000` for simulators/web, or `http://<LAN_IP>:4000` for physical devices on Wi-Fi)
- Expo Go app on mobile device (optional)

## Local Setup

1. Create `.env` from the template:
   ```bash
   cp .env.example .env
   ```
   Set `EXPO_PUBLIC_API_URL` to your backend URL.
2. Install and start Expo:
   ```bash
   npm install
   npx expo start --lan
   ```
3. Quality checks:
   ```bash
   npm run typecheck
   npm test
   npm run lint
   ```
