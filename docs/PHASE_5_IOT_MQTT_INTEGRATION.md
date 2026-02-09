# Phase 5 — IoT / MQTT Integration

**Status:** Complete (Code Ready — Requires Docker for Broker)  
**Date:** 09 February 2026

---

## Objective

Demonstrate the use of IoT communication data protocols by implementing MQTT publish/subscribe messaging. A simulated weather sensor publishes real-time data to an MQTT broker, and the frontend subscribes via WebSocket to receive live updates without page refresh.

---

## What Was Done

### 1. MQTT Broker — Mosquitto Configuration

**File:** `mosquitto/mosquitto.conf`

```
allow_anonymous true

# Standard MQTT protocol
listener 1883
protocol mqtt

# WebSocket for browser clients
listener 9001
protocol websockets

persistence true
persistence_location /mosquitto/data/
```

**Why Mosquitto:**
- Industry-standard lightweight MQTT broker used in real IoT deployments
- Supports both native MQTT (port 1883) and WebSocket (port 9001)
- WebSocket support is essential — browsers cannot use raw TCP/MQTT, so MQTT.js connects via WebSocket
- Runs efficiently in Docker with minimal resource footprint

### 2. MQTT Publisher — IoT Weather Sensor Simulator

**File:** `server/src/services/mqttPublisher.ts`

The backend Express server doubles as an IoT data publisher, simulating a weather sensor device:

**Behaviour:**
1. On server start, connects to Mosquitto broker at `mqtt://mosquitto:1883`
2. Publishes immediately upon connection, then every **10 seconds**
3. Each publish cycle fetches fresh data from the Open-Meteo API
4. Publishes to topic: `weather/pretoria/current`

**Message Format (JSON):**
```json
{
  "topic": "weather/pretoria/current",
  "timestamp": "2026-02-09T14:30:00.000Z",
  "sensorId": "csir-pretoria-001",
  "data": {
    "temperature": 30.7,
    "windspeed": 14.5,
    "winddirection": 35,
    "weathercode": 2,
    "is_day": 1,
    "time": "2026-02-09T14:30"
  },
  "location": {
    "latitude": -25.75,
    "longitude": 28.25,
    "name": "Pretoria (CSIR)"
  }
}
```

**Features:**
- Unique `clientId` per connection (prevents broker conflicts)
- Auto-reconnect with 5-second retry interval
- Connection timeout of 10 seconds
- QoS 0 (fire-and-forget, appropriate for sensor telemetry)
- Console logging for each publish event

### 3. MQTT Subscriber — Frontend Client

**File:** `client/src/hooks/useMqtt.ts`

The React frontend subscribes to the MQTT broker via WebSocket to receive real-time updates:

**Connection:**
- Connects to `ws://localhost:9001` (Mosquitto WebSocket listener)
- Subscribes to topic `weather/pretoria/current`
- Uses MQTT.js library (browser-compatible MQTT client)

**State Management:**
- `MqttStatus` tracks: `disconnected` → `connecting` → `connected`
- `enabled` flag — user can toggle live updates on/off
- On toggle off, client disconnects cleanly
- On unmount, client disconnects (prevents memory leaks)

**Message Handling:**
- Parses incoming JSON payload
- Extracts `data` (CurrentWeather) and `location` fields
- Reconstructs a full `OpenMeteoResponse` object
- Calls `onMessage(weatherData)` callback
- Dashboard updates the displayed data without page refresh

**Error Handling:**
- Connection errors set status to `'error'`
- Parse errors logged to console (don't crash the app)
- Reconnect attempts logged with status change to `'connecting'`

### 4. Live Indicator UI

**File:** `client/src/components/LiveIndicator.tsx`

Visual button showing MQTT connection status:

| Status | Display | Dot Colour | Style |
|---|---|---|---|
| Disconnected | "MQTT Off" | Grey | Muted border |
| Connecting | "MQTT Connecting..." | Amber (pulsing) | Warning style |
| Connected | "MQTT Live" | Green (slow pulse) | Success style |
| Error | "MQTT Error" | Red | Error style |

Clicking the button toggles live updates on/off.

### 5. Data Flow (MQTT)

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  Express Server (Publisher)                              │
│  ┌─────────────────────────────┐                        │
│  │ Every 10 seconds:           │                        │
│  │  1. Fetch Open-Meteo API    │                        │
│  │  2. Format IoT message      │                        │
│  │  3. Publish to MQTT topic   │─── MQTT (port 1883) ──┐│
│  └─────────────────────────────┘                       ││
│                                                        ││
│  Mosquitto Broker                                      ││
│  ┌─────────────────────────────┐                       ││
│  │ Topic: weather/pretoria/    │<──────────────────────┘│
│  │         current             │                        │
│  │                             │── WebSocket (9001) ──┐ │
│  └─────────────────────────────┘                      │ │
│                                                       │ │
│  React Client (Subscriber)                            │ │
│  ┌─────────────────────────────┐                      │ │
│  │ useMqtt hook:               │<─────────────────────┘ │
│  │  1. Connect via WebSocket   │                        │
│  │  2. Subscribe to topic      │                        │
│  │  3. Parse message           │                        │
│  │  4. Update dashboard data   │                        │
│  └─────────────────────────────┘                        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Running the MQTT System

The MQTT system requires the Mosquitto broker, which runs in Docker:

```bash
# Start all 3 services (client, server, mosquitto)
docker-compose up --build

# Or start just the broker for local development
docker run -d --name mosquitto -p 1883:1883 -p 9001:9001 \
  -v ./mosquitto/mosquitto.conf:/mosquitto/config/mosquitto.conf \
  eclipse-mosquitto:2
```

**Without Docker (development):**
- The Express server starts and attempts MQTT connection
- Connection fails gracefully with log message (server continues running)
- REST API works independently of MQTT
- When Mosquitto becomes available, auto-reconnect kicks in

---

## MQTT Protocol Details

| Parameter | Value | Rationale |
|---|---|---|
| Protocol | MQTT v5 | Latest standard, used by MQTT.js |
| Transport (server→broker) | TCP port 1883 | Standard MQTT transport |
| Transport (browser→broker) | WebSocket port 9001 | Browsers cannot use raw TCP |
| QoS | 0 (At most once) | Appropriate for sensor telemetry |
| Topic | `weather/pretoria/current` | Hierarchical topic structure |
| Publish interval | 10 seconds | Simulates frequent sensor readings |
| Reconnect period | 5 seconds | Resilient to broker restarts |
| Message format | JSON | Structured, parseable, standard |

---

## Tender Requirement Coverage

| Requirement | How Addressed |
|---|---|
| "Simulate in-time data updates" | Server publishes every 10s, client updates in real-time |
| "IoT communication data protocols" | MQTT protocol with Mosquitto broker |
| "Demonstrate use of IoT protocols" | Full pub/sub architecture: publisher, broker, subscriber |
| Real-time without refresh | WebSocket connection delivers data push, no polling needed |
