# Smart Lab Monitor — System Architecture

## 1. Current System

Smart Lab Monitor is an ESP32-based laboratory monitoring prototype with a cloud-connected backend and React dashboard.

Current data path:

```text
DHT11 ─┐
PZEM ──┤
mmWave ┤
MQ-2 ──┘
   |
   v
ESP32 firmware
   |-- OLED display (SSD1306)
   |-- Buzzer control
   |-- Wi-Fi
   |
   | HTTP(S) JSON telemetry
   v
Flask API (Render)
   |
   v
Supabase PostgreSQL
   |
   v
Flask read APIs
   |
   v
React dashboard
```

The backend also retains SQLite fallback capability for local development or when PostgreSQL configuration is not supplied.

## 2. Hardware Layer

| Component | Current role |
|---|---|
| ESP32-WROOM-32 / ESP32 DevKit | Main controller |
| DHT11 | Temperature and humidity |
| PZEM-004T | Electrical measurements |
| mmWave sensor | Digital presence detection |
| MQ-2 | Digital gas-threshold indication |
| SSD1306 OLED | Local display |
| Buzzer | Audible alert output |
| LEDs | Board/module status indication as wired |

The currently documented prototype uses DHT11, not DHT22. The exact mmWave model should be recorded only after confirming the module label.

## 3. Firmware Layer

Firmware is built with PlatformIO and the Arduino framework. It is divided into manager modules for cloud, Wi-Fi, DHT, mmWave, OLED, PZEM, buzzer and MQ-2 functions.

The main loop:
- Updates DHT11 on a 2,000 ms interval.
- Calls mmWave and MQ-2 monitoring continuously.
- Updates buzzer logic.
- Maintains Wi-Fi.
- Calls `cloudManagerUpdate()` continuously; the cloud manager controls its own upload interval.
- Refreshes OLED every 500 ms.
- Prints serial status every 2,000 ms.

Current cloud upload cadence is approximately 5 seconds. A 1.5-second cadence is a proposed optimization, not yet confirmed as implemented. DHT11 sampling should remain at its supported interval; faster cloud publication can reuse the latest cached reading.

Local monitoring should continue when the network or backend is unavailable.

## 4. Backend and Database Layer

- Flask receives ESP32 JSON data at `POST /api/sensor`.
- `GET /api/sensor` returns recent history, newest first.
- `GET /api/sensor/latest` returns the newest record.
- `GET /api/health` checks backend/database availability.
- Supabase PostgreSQL is used for deployed cloud persistence.
- SQLite fallback remains available in the backend.

The frontend communicates with Flask APIs only. It must not connect directly to PostgreSQL.

## 5. Frontend Layer

The React/Vite dashboard provides:
- Current sensor readings.
- Environmental and electrical monitoring.
- Presence and MQ-2 gas status.
- Sensor history and charts.
- Cloud/API connectivity status.
- ESP32 freshness/online status inferred from the latest stored timestamp.

Cloud availability and device availability are separate states. An accessible API with old records does not mean the ESP32 is online.

## 6. Current vs Future Architecture

| Capability | Status |
|---|---|
| ESP32 Wi-Fi telemetry to Flask | Implemented and demonstrated |
| Current `/api/sensor` route | Implemented |
| Render backend deployment | Deployed |
| Supabase PostgreSQL storage | Integrated in deployed backend |
| SQLite fallback | Supported |
| React dashboard | Implemented |
| MQTT over TLS | Future |
| Versioned `/api/v1/telemetry` endpoint | Future |
| Device API-key authentication | Requires verification / future hardening |
| OTA updates | Future |
| Local web server / mDNS | Future |

## 7. Reliability and Security

- Sensor acquisition and local alert behavior should not block on cloud requests.
- Network failures must not halt local monitoring.
- Validate TLS certificates in production firmware.
- Keep secrets out of source control and frontend bundles.
- PZEM mains-side wiring requires suitable isolation and qualified installation.
- MQ-2 digital threshold output must not be represented as ppm concentration.
