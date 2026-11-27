# Danger Zone BD (Frontend UI)

A frontend-only visual prototype of **Danger Zone BD**, built with Next.js (App Router), React, TypeScript, Tailwind CSS, Leaflet, and Zustand.

## Current Project State

- **Frontend-only:** Runs purely as a Next.js web application (`apps/web`) with shared TypeScript types (`packages/shared`). No backend API, WebSocket server, or database is connected.
- **Empty initial state:** All incident lists, safe zones, user profiles, and telemetry counters start empty / at `0`.
- **Visual-only controls:** Top-level navigation links work so every page can be previewed, while buttons and form submissions are disabled in-place (visually unchanged, non-functional on click/submit).

## Project Structure

```text
├── apps/
│   └── web/            # Next.js 14 frontend application
├── packages/
│   └── shared/         # Shared TypeScript types and helpers
├── package.json        # Root workspace scripts
├── pnpm-workspace.yaml
└── turbo.json
```

## Available Pages

- `/` — Live Map & Threat Feed layout
- `/feed` — Incident Feed view
- `/safe-zones` — Safe Shelters view
- `/routes` — Safe Routes planner view
- `/alerts` — Alert Zones view
- `/profile` — Citizen Profile view
- `/report` — Report Threat form & pin map view
- `/reports/[id]` — Incident Detail view
- `/admin` — Admin Portal view
- `/health` — System Status view

## Getting Started

### Prerequisites

- Node.js
- pnpm (`9.x`)

### Run Locally

```bash
pnpm install
pnpm dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000) in your browser.

### Other Commands

```bash
pnpm typecheck
pnpm lint
pnpm build
```

## Environment Variables

Optional frontend configuration (see `.env.example` and `apps/web/.env.example`):

- `NEXT_PUBLIC_APP_URL` — Base URL of the app (default: `http://localhost:3000`)
- `NEXT_PUBLIC_MAP_DEFAULT_LAYER` — Default map layer (`google_streets` | `google_hybrid` | `osm`)
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` — Optional Google Maps API key
