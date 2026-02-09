# CSIR Weather Dashboard

**A Single Page Web Application demonstrating modern web development, RESTful API integration, IoT communication protocols (MQTT), containerization, and automated testing.**

Developed by **Tesile Solutions (Pty) Ltd** for CSIR EOI No. 8121/10/02/2026.

---

## Overview

This application fetches real-time weather data for Pretoria, South Africa from the Open-Meteo API and displays it in two interactive formats:

- **Grid View** — Responsive card layout presenting weather metrics
- **Interactive Tree View** — Collapsible/expandable JSON tree for data exploration

The application also demonstrates IoT communication using the **MQTT protocol**, simulating real-time weather sensor data updates via a Mosquitto MQTT broker.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js, Express.js, TypeScript |
| IoT Protocol | MQTT (Mosquitto broker), MQTT.js client |
| Containerization | Docker, Docker Compose, Nginx |
| Testing | Vitest + React Testing Library (frontend), Jest + Supertest (backend) |

---

## Architecture

```
┌──────────────┐    ┌──────────────┐    ┌────────────────────┐
│   Client     │    │   Server     │    │   Mosquitto        │
│  (React SPA) │    │  (Express)   │    │  (MQTT Broker)     │
│   Nginx :80  │    │  Node :3001  │    │  MQTT :1883        │
│              │───>│              │    │  WebSocket :9001   │
│              │    │              │───>│                    │
│              │<────────────────────────│                    │
└──────────────┘    └──────────────┘    └────────────────────┘
```

1. **User clicks "Fetch Weather"** → Client calls Server REST API
2. **Server proxies** request to Open-Meteo API → returns weather data
3. **Data displays** in Grid View or Tree View (user toggles)
4. **Live Updates enabled** → Server publishes to MQTT broker every 10s
5. **Client subscribes** via WebSocket → receives real-time updates

---

## Quick Start with Docker

### Prerequisites
- Docker and Docker Compose installed

### Run the Application

```bash
# Clone the repository
git clone <repository-url>
cd csir-weather-app

# Build and start all services
docker-compose up --build

# Application is available at:
# → http://localhost        (Web Application)
# → http://localhost:3001   (API Server)
# → localhost:1883          (MQTT Broker)
# → localhost:9001          (MQTT WebSocket)
```

### Docker Hub

```bash
# Pull pre-built images
docker pull tesilesolutions/csir-weather-client:latest
docker pull tesilesolutions/csir-weather-server:latest

# Run with Docker Compose (uses local Mosquitto)
docker-compose up
```

---

## Local Development

### Client (React)

```bash
cd client
npm install
npm run dev
# → http://localhost:5173
```

### Server (Express)

```bash
cd server
npm install
npm run dev
# → http://localhost:3001
```

### MQTT Broker (requires Docker)

```bash
docker run -d --name mosquitto -p 1883:1883 -p 9001:9001 \
  -v ./mosquitto/mosquitto.conf:/mosquitto/config/mosquitto.conf \
  eclipse-mosquitto:2
```

---

## Running Tests

```bash
# Frontend tests
cd client
npm test

# Backend tests
cd server
npm test
```

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/weather` | Fetch current weather (default: Pretoria) |
| GET | `/api/weather?lat=-25.75&lon=28.19` | Fetch weather for specific coordinates |
| GET | `/api/health` | Server health check |

### MQTT Topics

| Topic | Description |
|---|---|
| `weather/pretoria/current` | Real-time weather sensor data (published every 10s) |

---

## Project Structure

```
csir-weather-app/
├── client/          # React Frontend (SPA)
├── server/          # Node.js/Express Backend
├── mosquitto/       # MQTT Broker Configuration
├── docker-compose.yml
└── README.md
```

---

## License

Developed by Tesile Solutions (Pty) Ltd. All rights reserved.
