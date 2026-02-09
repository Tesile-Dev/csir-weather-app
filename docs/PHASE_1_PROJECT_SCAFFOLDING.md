# Phase 1 — Project Scaffolding

**Status:** Complete  
**Date:** 09 February 2026

---

## Objective

Set up the full project structure, install all dependencies, create configuration files, and establish the foundation for a three-service architecture (Client, Server, MQTT Broker).

---

## What Was Done

### 1. Project Structure Created

```
csir-weather-app/
├── client/                          # React Frontend (SPA)
│   ├── public/favicon.svg
│   ├── src/
│   │   ├── components/              # 9 React components
│   │   ├── hooks/                   # 2 custom hooks
│   │   ├── services/                # 1 API service
│   │   ├── types/                   # TypeScript definitions
│   │   ├── utils/                   # Utility functions
│   │   ├── __tests__/               # Frontend test suite
│   │   ├── main.tsx                 # Entry point
│   │   └── index.css                # Global styles + Tailwind
│   ├── Dockerfile                   # Multi-stage (Node build + Nginx serve)
│   ├── nginx.conf                   # Production Nginx config
│   ├── index.html                   # SPA entry HTML
│   ├── vite.config.ts               # Vite build config with API proxy
│   ├── vitest.config.ts             # Test runner config
│   ├── tailwind.config.js           # Tailwind CSS theme
│   ├── postcss.config.js            # PostCSS pipeline
│   ├── tsconfig.json                # TypeScript config
│   └── package.json                 # Dependencies and scripts
│
├── server/                          # Node.js/Express Backend
│   ├── src/
│   │   ├── routes/weather.ts        # API routes
│   │   ├── services/                # Weather service + MQTT publisher
│   │   ├── __tests__/               # Backend test suite
│   │   └── index.ts                 # Express entry point
│   ├── Dockerfile                   # Node.js container
│   ├── jest.config.js               # Jest test config
│   ├── tsconfig.json                # TypeScript config
│   └── package.json                 # Dependencies and scripts
│
├── mosquitto/                       # MQTT Broker
│   └── mosquitto.conf               # Mosquitto config (MQTT + WebSocket)
│
├── docker-compose.yml               # 3-service orchestration
├── .dockerignore
├── .gitignore
└── README.md
```

### 2. Client Dependencies Installed

| Package | Purpose |
|---|---|
| react 18 | UI library |
| react-dom 18 | DOM rendering |
| mqtt 5.x | MQTT client (WebSocket) |
| vite 6.x | Build tool |
| @vitejs/plugin-react | React support for Vite |
| typescript 5.6 | Type safety |
| tailwindcss 3.4 | Utility-first CSS |
| autoprefixer | CSS vendor prefixing |
| postcss | CSS processing pipeline |
| vitest 2.x | Test runner |
| @testing-library/react 16 | Component testing |
| @testing-library/jest-dom 6 | DOM assertions |
| jsdom | Browser environment for tests |

### 3. Server Dependencies Installed

| Package | Purpose |
|---|---|
| express 4.x | HTTP server framework |
| cors | Cross-origin request handling |
| mqtt 5.x | MQTT publisher client |
| node-fetch 3.x | HTTP client for API proxy |
| typescript 5.6 | Type safety |
| tsx | TypeScript execution (dev) |
| jest 29.x | Test runner |
| ts-jest | TypeScript support for Jest |
| supertest 7.x | HTTP assertion testing |

### 4. Configuration Files Created

- **Vite** — Dev server on port 5173, API proxy to port 3001
- **TypeScript** — Strict mode, ES2020 target, path aliases
- **Tailwind** — Custom colour palette (primary blue, surface slate), custom animations (fade-in, slide-up)
- **Nginx** — SPA routing, gzip compression, API proxy to backend, static asset caching
- **Mosquitto** — MQTT on port 1883, WebSocket on port 9001, anonymous access for demo
- **Docker Compose** — 3 services (client, server, mosquitto), shared network, named volumes

### 5. Build Verification

| Check | Result |
|---|---|
| Client TypeScript compilation | Pass |
| Client Vite production build | Pass (533 KB bundle) |
| Server TypeScript compilation | Pass |

---

## Key Design Decisions

- **Monorepo structure** with separate `client/` and `server/` folders rather than a single project, demonstrating multi-service architecture
- **Multi-stage Docker builds** for the client (Node for building, Nginx for serving) — smaller production image
- **Vite proxy** in development eliminates CORS issues without additional configuration
- **Tailwind CSS** with custom theme for consistent, modern design language
- **Dark theme** as the default for a modern, professional appearance

---

## Files Created

Total: 55 files (excluding node_modules and build artifacts)
