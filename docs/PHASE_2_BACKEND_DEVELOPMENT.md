# Phase 2 — Backend Development

**Status:** Complete  
**Date:** 09 February 2026

---

## Objective

Build the Node.js/Express.js backend server that proxies the Open-Meteo weather API, validates requests, handles errors, and provides a health check endpoint. Write automated tests with Jest and Supertest.

---

## What Was Done

### 1. Express Server (`server/src/index.ts`)

- Express server running on port 3001 (configurable via `PORT` env var)
- CORS middleware enabled for cross-origin requests
- JSON body parser middleware
- Route mounting for `/api` prefix
- Health check endpoint at `/api/health`
- MQTT publisher auto-start on server boot (connects to Mosquitto broker)

### 2. Weather API Route (`server/src/routes/weather.ts`)

**Endpoint:** `GET /api/weather`

| Parameter | Type | Default | Description |
|---|---|---|---|
| `lat` | query (float) | -25.75 | Latitude (-90 to 90) |
| `lon` | query (float) | 28.19 | Longitude (-180 to 180) |

**Behaviour:**
- Defaults to Pretoria/CSIR coordinates when no parameters provided
- Validates latitude range (-90 to 90)
- Validates longitude range (-180 to 180)
- Returns 400 with descriptive error for invalid coordinates
- Proxies request to Open-Meteo API
- Returns 500 with error message on upstream API failure

**Sample Response:**
```json
{
  "latitude": -25.75,
  "longitude": 28.25,
  "generationtime_ms": 0.055,
  "utc_offset_seconds": 0,
  "timezone": "GMT",
  "timezone_abbreviation": "GMT",
  "elevation": 1327,
  "current_weather": {
    "time": "2026-02-09T14:15",
    "interval": 900,
    "temperature": 30.7,
    "windspeed": 14.5,
    "winddirection": 35,
    "is_day": 1,
    "weathercode": 2
  },
  "current_weather_units": {
    "time": "iso8601",
    "interval": "seconds",
    "temperature": "°C",
    "windspeed": "km/h",
    "winddirection": "°",
    "is_day": "",
    "weathercode": "wmo code"
  }
}
```

### 3. Weather Service (`server/src/services/weatherService.ts`)

- Constructs Open-Meteo API URL with latitude, longitude, and `current_weather=true`
- Typed response interface (`WeatherApiResponse`)
- Console logging for request tracing
- Error handling with descriptive messages

### 4. MQTT Publisher (`server/src/services/mqttPublisher.ts`)

- Connects to Mosquitto MQTT broker
- Publishes fresh weather data every 10 seconds to topic `weather/pretoria/current`
- Each message includes: timestamp, sensorId, weather data, and location metadata
- Auto-reconnect on connection loss
- Structured JSON message format simulating an IoT weather sensor

### 5. Automated Backend Tests (10 tests)

**Test file:** `server/src/__tests__/weather.test.ts`

| Test | Description | Result |
|---|---|---|
| Health check returns status | `GET /api/health` returns `{ status: "ok" }` | Pass |
| Default Pretoria weather | `GET /api/weather` returns valid weather data | Pass |
| Custom coordinates (Cape Town) | `GET /api/weather?lat=-33.93&lon=18.42` works | Pass |
| Invalid latitude (out of range) | `lat=999` returns 400 error | Pass |
| Invalid longitude (out of range) | `lon=999` returns 400 error | Pass |
| Response includes units | `current_weather_units` present in response | Pass |
| Response includes metadata | elevation, timezone, generationtime_ms present | Pass |

**Test file:** `server/src/__tests__/mqttPublisher.test.ts`

| Test | Description | Result |
|---|---|---|
| Fetch weather from Open-Meteo | Direct API call returns valid data | Pass |
| Different coordinates | Cape Town coordinates return correct latitude | Pass |
| Includes metadata | Elevation, timezone, generation time present | Pass |

---

## Manual Verification

```
GET http://localhost:3001/api/health
→ 200 { "status": "ok", "service": "csir-weather-server" }

GET http://localhost:3001/api/weather
→ 200 { "latitude": -25.75, "current_weather": { "temperature": 30.7, ... } }

GET http://localhost:3001/api/weather?lat=-33.93&lon=18.42
→ 200 { "latitude": -34, "current_weather": { "temperature": 20.0, ... } }

GET http://localhost:3001/api/weather?lat=999&lon=28
→ 400 { "error": "Latitude must be between -90 and 90" }
```

---

## Test Results

```
Test Suites: 2 passed, 2 total
Tests:       10 passed, 10 total
Time:        7.827s
```
