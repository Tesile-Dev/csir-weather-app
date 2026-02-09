# Phase 3 — Frontend Core

**Status:** Complete  
**Date:** 09 February 2026

---

## Objective

Build the React SPA with all core components, custom hooks for API calls and MQTT subscription, service layer for weather data fetching, and a modern dark-themed UI with Tailwind CSS.

---

## What Was Done

### 1. Components Built (9 total)

| Component | File | Purpose |
|---|---|---|
| **App** | `App.tsx` | Root component — layout with Header, Dashboard, Footer |
| **Header** | `Header.tsx` | Sticky header with app title, CSIR subtitle, tech badges |
| **WeatherDashboard** | `WeatherDashboard.tsx` | Main container — manages state, view mode, live toggle |
| **LocationSelector** | `LocationSelector.tsx` | Dropdown with 5 SA cities + Fetch button (interactive UI element) |
| **GridView** | `GridView.tsx` | Responsive card grid — 6 weather cards + location metadata |
| **TreeView** | `TreeView.tsx` | Interactive collapsible JSON tree with syntax highlighting |
| **ViewToggle** | `ViewToggle.tsx` | Grid/Tree toggle with active state styling |
| **LiveIndicator** | `LiveIndicator.tsx` | MQTT connection status button (Off/Connecting/Live/Error) |
| **LoadingSpinner** | `LoadingSpinner.tsx` | Animated loading state with spinner |

### 2. Custom Hooks (2)

**useWeatherApi** — REST API integration hook
- Manages `data`, `loading`, `error`, `lastUpdated` state
- `fetchWeather(lat, lon)` triggers API call
- `setData(data)` allows MQTT to update the data externally
- Proper error handling with user-friendly messages

**useMqtt** — MQTT subscription hook
- Connects to Mosquitto broker via WebSocket (`ws://localhost:9001`)
- Subscribes to `weather/pretoria/current` topic
- Parses incoming messages and reconstructs `OpenMeteoResponse`
- Manages connection status (disconnected → connecting → connected)
- Auto-reconnect on connection loss
- Clean disconnect on unmount or toggle off

### 3. Service Layer

**weatherService.ts**
- `fetchWeatherData(lat, lon)` — calls backend API at `/api/weather`
- `checkServerHealth()` — calls `/api/health` for uptime monitoring
- Error handling with status code and message extraction

### 4. Type Definitions

**weather.ts** — Full TypeScript interfaces:
- `OpenMeteoResponse` — Complete API response shape
- `CurrentWeather` — Temperature, windspeed, direction, weathercode, time
- `CurrentWeatherUnits` — Units for each field
- `LocationPreset` — City selector data shape
- `ViewMode` — `'grid' | 'tree'` union type
- `MqttStatus` — `'disconnected' | 'connecting' | 'connected' | 'error'`
- `MqttWeatherMessage` — IoT sensor message format
- `WEATHER_CODES` — WMO code to description/icon mapping (22 codes)

### 5. Utility Functions

**formatters.ts:**
- `getWeatherInfo(code)` — WMO code to description + emoji
- `formatTemperature(temp)` — e.g. `"30.7°C"`
- `formatWindSpeed(speed)` — e.g. `"14.5 km/h"`
- `formatWindDirection(degrees)` — e.g. `"NNE (35°)"` (16-point compass)
- `formatTimestamp(iso)` — e.g. `"9 Feb 2026, 16:15"`
- `formatRelativeTime(iso)` — e.g. `"just now"`, `"5s ago"`, `"3m ago"`

### 6. UI Design

- **Dark theme** — Slate/navy background (`surface-950`) with blue accents (`primary-600`)
- **Card components** — Rounded corners, subtle borders, hover glow effects
- **Responsive grid** — 1 column (mobile), 2 columns (tablet), 3 columns (desktop)
- **Colour-coded data** — Temperature turns red above 30°C, blue below 10°C
- **Animations** — Fade-in on load, slide-up on data arrival, pulse on live connection
- **Custom CSS components** — `.card`, `.btn-primary`, `.btn-secondary`, `.badge-*`

### 7. Location Presets

| City | Latitude | Longitude |
|---|---|---|
| Pretoria (CSIR) — default | -25.75 | 28.19 |
| Johannesburg | -26.20 | 28.04 |
| Cape Town | -33.93 | 18.42 |
| Durban | -29.86 | 31.02 |
| Bloemfontein | -29.09 | 26.16 |

---

## Data Flow

```
User selects city → clicks "Fetch Weather"
  → LocationSelector calls onFetch(lat, lon)
    → useWeatherApi.fetchWeather(lat, lon)
      → weatherService.fetchWeatherData(lat, lon)
        → fetch('/api/weather?lat=...&lon=...')
          → Vite proxy → Express (port 3001)
            → Open-Meteo API
              → Response flows back
                → setData(response)
                  → WeatherDashboard re-renders
                    → GridView or TreeView displays data
```

---

## Vite Dev Server

```
Frontend:  http://localhost:5173
API Proxy: /api/* → http://localhost:3001
```

The Vite proxy configuration ensures the frontend can call `/api/weather` without CORS issues during development. In production (Docker), Nginx handles the same proxy role.

---

## Verification

- Frontend renders at http://localhost:5173
- Vite proxy passes API calls through to backend
- `GET http://localhost:5173/api/weather` returns live weather data
- All 5 location presets can be selected and fetched
- Grid View displays 6 weather cards + location metadata
- Tree View renders collapsible interactive JSON tree
- View toggle switches between Grid and Tree smoothly
- Empty state displays before first fetch
- Loading spinner shows during API calls
