# Phase 7 — Docker & Deployment

**Status:** Ready for Execution  
**Date:** 09 February 2026

---

## Objective

Containerize all three services using Docker, orchestrate with Docker Compose, and publish images to Docker Hub for evaluation.

---

## Docker Configuration

### 1. Client Dockerfile (Multi-Stage Build)

**File:** `client/Dockerfile`

```dockerfile
# Stage 1: Build React app with Node.js
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine AS production
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Why Multi-Stage:**
- Build stage uses `node:20-alpine` (~180MB) for compilation
- Production stage uses `nginx:alpine` (~40MB) — final image is small
- Build dependencies (node_modules, TypeScript, Vite) are discarded
- Only the compiled static files are copied to the production image

### 2. Server Dockerfile

**File:** `server/Dockerfile`

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --only=production
COPY . .
RUN npm install typescript --save-dev && npm run build && npm remove typescript
EXPOSE 3001
CMD ["node", "dist/index.js"]
```

### 3. Docker Compose

**File:** `docker-compose.yml`

Three services orchestrated on a shared bridge network:

| Service | Image | Port | Depends On |
|---|---|---|---|
| **mosquitto** | eclipse-mosquitto:2 | 1883 (MQTT), 9001 (WebSocket) | — |
| **server** | ./server (build) | 3001 | mosquitto |
| **client** | ./client (build) | 80 | server |

**Environment Variables (server):**
- `NODE_ENV=production`
- `PORT=3001`
- `MQTT_BROKER_URL=mqtt://mosquitto:1883`
- `OPEN_METEO_API=https://api.open-meteo.com/v1/forecast`

**Volumes:**
- `mosquitto-data` — Persistent MQTT data
- `mosquitto-log` — Broker logs

**Network:** `csir-network` (bridge driver)

---

## Deployment Steps

### Prerequisites

- Docker Desktop installed
- Docker Compose available

### Build and Run

```bash
# Navigate to project root
cd csir-weather-app

# Build and start all services
docker-compose up --build

# Run in background
docker-compose up --build -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### Access Points

| Service | URL |
|---|---|
| Web Application | http://localhost |
| API Server | http://localhost:3001 |
| API Health Check | http://localhost:3001/api/health |
| MQTT Broker | localhost:1883 |
| MQTT WebSocket | localhost:9001 |

---

## Docker Hub Publishing

```bash
# Tag images
docker tag csir-weather-app-client tesilesolutions/csir-weather-client:latest
docker tag csir-weather-app-server tesilesolutions/csir-weather-server:latest

# Push to Docker Hub
docker push tesilesolutions/csir-weather-client:latest
docker push tesilesolutions/csir-weather-server:latest
```

### Pull Commands (for CSIR evaluators)

```bash
# Pull pre-built images
docker pull tesilesolutions/csir-weather-client:latest
docker pull tesilesolutions/csir-weather-server:latest

# Run with Docker Compose (also pulls Mosquitto automatically)
docker-compose up
```

---

## Container Architecture

```
┌─────────────────────────── Docker Host ──────────────────────────┐
│                                                                   │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────────┐ │
│  │  csir-client     │  │  csir-server     │  │  csir-mosquitto  │ │
│  │  (Nginx)         │  │  (Node.js)       │  │  (MQTT Broker)   │ │
│  │                  │  │                  │  │                  │ │
│  │  Port 80 ←──────→│  │  Port 3001       │  │  Port 1883       │ │
│  │  (public)        │  │  (internal+pub)  │  │  Port 9001       │ │
│  │                  │  │                  │  │  (WebSocket)     │ │
│  │  Static files    │  │  API proxy       │  │                  │ │
│  │  from Vite build │  │  MQTT publisher  │  │  Pub/Sub routing │ │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘ │
│           │                     │                      │          │
│           └─────────────────────┴──────────────────────┘          │
│                         csir-network (bridge)                     │
└───────────────────────────────────────────────────────────────────┘
```

---

## Tender Requirement Coverage

| Requirement | How Addressed |
|---|---|
| "Application must be containerized using Docker" | All 3 services containerized with Dockerfiles |
| "Application must run successfully inside a Docker container" | `docker-compose up --build` starts entire system |
| "Containerized application must be published to Docker Hub" | Tagged and pushed to tesilesolutions/ namespace |
| "Provide Docker Hub repository link including pull commands" | Pull commands documented in README.md |
