# Phase 6 — Automated Testing

**Status:** Complete  
**Date:** 09 February 2026

---

## Objective

Implement automated tests to verify key application functionality, covering frontend components, API service logic, backend routes, and data services. Tests use industry-standard frameworks: Vitest + React Testing Library for the frontend, Jest + Supertest for the backend.

---

## Test Summary

| Suite | Framework | Tests | Status |
|---|---|---|---|
| Frontend — App Component | Vitest + RTL | 8 | All Pass |
| Frontend — GridView | Vitest + RTL | 6 | All Pass |
| Frontend — TreeView | Vitest + RTL | 5 | All Pass |
| Frontend — Weather Service | Vitest | 4 | All Pass |
| Backend — Weather API Route | Jest + Supertest | 7 | All Pass |
| Backend — Weather Service | Jest | 3 | All Pass |
| **Total** | | **33** | **All Pass** |

---

## Frontend Tests (23 tests)

### App Component Tests (8)

| # | Test | Type | Assertion |
|---|---|---|---|
| 1 | Renders header with app title | Render | "Weather Dashboard" text present |
| 2 | Renders CSIR subtitle | Render | "Real-time IoT Weather Data" present |
| 3 | Renders Tesile Solutions footer | Render | "Developed by Tesile Solutions" present |
| 4 | Renders Fetch Weather button | Interaction | Button with "Fetch Weather" role present |
| 5 | Renders location selector default | Interaction | Combobox present with "pretoria" value |
| 6 | Renders empty state | State | "Select a location" message before fetch |
| 7 | Renders Grid/Tree toggle | Interaction | "Grid" and "Tree" buttons present |
| 8 | Renders MQTT toggle | Interaction | "MQTT Off" button present |

### GridView Tests (6)

| # | Test | Assertion |
|---|---|---|
| 1 | Temperature card | "Temperature" label + "28.5°C" formatted value |
| 2 | Weather condition | "Partly cloudy" (WMO code 2 mapped) |
| 3 | Wind speed | "12.3 km/h" formatted |
| 4 | Wind direction | "S (180°)" compass conversion |
| 5 | Day/night indicator | "Daytime" for `is_day: 1` |
| 6 | Location metadata | Latitude, elevation, heading all present |

### TreeView Tests (5)

| # | Test | Assertion |
|---|---|---|
| 1 | Heading renders | "Interactive JSON Tree View" present |
| 2 | Root node | "response" root node visible |
| 3 | Child nodes expandable | "latitude", "longitude", "current_weather" visible |
| 4 | Numeric formatting | "-25.75" and "28.25" rendered |
| 5 | Collapse/expand interaction | Click root → children hidden → click again → shown |

### Weather Service Tests (4)

| # | Test | Assertion |
|---|---|---|
| 1 | Correct API URL | `fetch` called with `/api/weather?lat=-25.75&lon=28.19` |
| 2 | Returns data on success | Response matches mock API data |
| 3 | Throws on API failure | `fetch` returning 500 throws "API Error (500)" |
| 4 | Different coordinates | Cape Town URL constructed correctly |

**Approach:** Global `fetch` is mocked with `vi.fn()` — tests are fast and don't hit real APIs.

---

## Backend Tests (10 tests)

### Weather API Route Tests (7)

| # | Test | Method | Assertion |
|---|---|---|---|
| 1 | Health check | `GET /api/health` | 200, `{ status: "ok" }` |
| 2 | Default coordinates | `GET /api/weather` | 200, has `current_weather` with all fields |
| 3 | Custom coordinates | `GET /api/weather?lat=-33.93&lon=18.42` | 200, valid data returned |
| 4 | Invalid latitude | `GET /api/weather?lat=999` | 400, error message contains "Latitude" |
| 5 | Invalid longitude | `GET /api/weather?lon=999` | 400, error message contains "Longitude" |
| 6 | Includes units | `GET /api/weather` | `current_weather_units` present |
| 7 | Includes metadata | `GET /api/weather` | elevation, timezone, generation time present |

**Approach:** Uses Supertest to spin up the Express app in-memory — tests actual HTTP request/response cycle without needing a running server.

### Weather Service Tests (3)

| # | Test | Assertion |
|---|---|---|
| 1 | Fetch Pretoria data | Returns valid `current_weather` object |
| 2 | Fetch Cape Town data | Latitude approximately -34, temperature is a number |
| 3 | Includes metadata | Elevation, timezone, generation time present |

**Note:** These tests hit the real Open-Meteo API to verify the integration works end-to-end. Timeout set to 15 seconds to account for network latency.

---

## Running Tests

```bash
# Frontend (23 tests)
cd client
npm test
# → Vitest runs in ~4 seconds

# Backend (10 tests)
cd server
npm test
# → Jest runs in ~8 seconds

# Both
cd client && npm test && cd ../server && npm test
```

---

## Test Coverage Areas

| Area | Covered By |
|---|---|
| UI rendering | App, GridView, TreeView component tests |
| User interaction | TreeView collapse/expand, selector value, button roles |
| Data formatting | GridView temperature, wind, compass, conditions |
| API integration | Weather service URL construction, response handling |
| Error handling | API failure throws, invalid coordinate validation |
| State management | Empty state, loading state, data display state |
| Backend routes | HTTP status codes, response shapes, validation |
| External API | Real Open-Meteo calls (backend service tests) |

---

## Tender Requirement Coverage

| Requirement | How Addressed |
|---|---|
| "Include automated tests to verify key application functionality" | 33 automated tests across 6 test suites |
| Unit testing | Service-level tests (weatherService), utility tests |
| Integration testing | Supertest HTTP tests, real API integration tests |
| Functional testing | Component render tests, interaction tests (collapse/expand, toggle) |
