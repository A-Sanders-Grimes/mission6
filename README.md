# M6 · Final Boss: APEX Garage & Telemetry (Next.js 16)

Next.js 16 App Router application continuing the Garage Car Build & Telemetry domain, featuring Server Components, a dynamic `/builds/[slug]` route, a `/api/builds` Route Handler consumed by the client UI, `not-found.tsx` / `error.tsx` boundaries, and a Vitest + React Testing Library test suite.

## How to Run
1. Install dependencies: `npm install`
2. Run Vitest suite: `npm test`
3. Start development server: `npm run dev`
4. Build production bundle: `npm run build`

## Production URL (Vercel Bonus)
Add your deployed Vercel URL here once deployed (e.g., `https://your-mission6-app.vercel.app`).

## AI Usage & Supervision
I used Gemini as an architectural consultant to design the Next.js 16 App Router folder structure, dynamic `[slug]` route, `/api/builds` Route Handler, and Vitest test suite.
- **Instructions given:** Build a Next.js 16 App Router garage build registry with Server Components by default, a minimal `'use client'` filter/registration layer that consumes `/api/builds`, `not-found.tsx`/`error.tsx` boundaries, and Vitest tests covering edge cases.
- **What I caught & fixed:** Initially, the filter bar only filtered in-memory props without actually refetching from `/api/builds`; I updated `GarageRegistryClient` so changing filters fetches `GET /api/builds?tier=...` and submitting new builds posts to `POST /api/builds`, and added duplicate-slug protection plus Route Handler status-code tests (`200`, `201`, `400`, `405`).

## Autopsy
1. **Server vs. Client boundary:** `HomePage` and `/builds/[slug]` run as Server Components by default (with `await params` in Next.js 16), isolating `'use client'` strictly to `BuildFilterBar`, `GarageRegistryClient`, and `error.tsx`.
2. **Route Handler integration:** `/api/builds` validates inputs and returns explicit HTTP status codes (`200`, `201`, `400`, `405`), and is directly consumed by the client UI for both filtering and adding builds.
