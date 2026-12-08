# Project Status — Smart Lab Monitor

## 1. Overall Status

**Status:** Working prototype with deployed cloud backend and React dashboard; active development continues.

The project currently uses ESP32 firmware, multiple sensor managers, Flask, Supabase PostgreSQL, SQLite fallback and a React/Vite dashboard.

## 2. Demonstrated / Integrated Components

| Component or capability | Current status |
|---|---|
| ESP32 PlatformIO firmware | Build/upload demonstrated |
| DHT11 | Integrated; reads scheduled every 2 seconds |
| SSD1306 OLED | Integrated; six rotating pages |
| PZEM-004T | Manager integrated; validate measurements and units |
| mmWave digital presence | Integrated on GPIO 34; validate behavior |
| MQ-2 digital output | Integrated on GPIO 19 |
| MQ-2 analog AO | Not connected |
| Buzzer | Integrated on GPIO 25; verify all alert cases |
| Wi-Fi manager | Integrated |
| Flask `/api/sensor` | Implemented and used by firmware |
| Render backend | Deployed |
| Supabase PostgreSQL | Used by deployed backend |
| SQLite fallback | Supported |
| `/api/health` | Implemented |
| `/api/sensor` GET | Implemented |
| `/api/sensor/latest` | Implemented |
| React dashboard | Implemented |
| Sensor history / charts | Implemented |
| Cloud/device status distinction | Implemented in dashboard |

## 3. Current Pin Map

| Component | GPIO |
|---|---:|
| DHT11 | 16 |
| OLED SDA | 21 |
| OLED SCL | 22 |
| mmWave output | 34 |
| Buzzer | 25 |
| PZEM RX | 26 |
| PZEM TX | 27 |
| MQ-2 DO | 19 |

## 4. Timing

| Task | Current timing |
|---|---:|
| DHT11 acquisition | 2,000 ms |
| OLED refresh | 500 ms |
| Serial status | 2,000 ms |
| Cloud upload | Approximately 5 seconds; controlled by cloud manager |
| Dashboard refresh | Approximately 5 seconds in the current App.jsx implementation |

The 1.5-second cloud upload and dashboard refresh are proposed optimizations, not confirmed current behavior.

## 5. Backend and Database

- Deployed backend: `https://smart-lab-monitor-api.onrender.com`
- Database: Supabase PostgreSQL in deployment.
- SQLite fallback: supported.
- `POST /api/sensor`: current firmware write endpoint.
- `GET /api/sensor`: history, newest first, up to 1,000 records.
- `GET /api/sensor/latest`: latest record.
- `GET /api/health`: backend/database health.

## 6. Dashboard Status

The React dashboard includes current monitoring cards, charts, history and connectivity indicators. Cloud API availability is distinct from ESP32 availability. Device status is inferred from the timestamp of the latest database record; a stale record must not be treated as proof that the device is online.

## 7. Known Limitations

- MQ-2 uses digital DO only; AO is not connected.
- MQ-2 digital state is not ppm concentration.
- Exact mmWave module model should be verified from the physical module.
- PZEM readings and units should be checked against reference measurements.
- Cloud upload cadence remains approximately 5 seconds until cloud manager timer is changed and tested.
- Production TLS certificate validation and robust device authentication require review.
- MQTT over TLS and versioned `/api/v1/telemetry` are not current integrated interfaces.

## 8. Next Priorities

1. Verify sensor measurements and alert behavior on hardware.
2. Review and test cloud manager timing.
3. If desired, change cloud upload cadence to 1.5 seconds without increasing DHT11 read frequency.
4. Optimize dashboard polling to use the latest endpoint for live status.
5. Verify TLS and device authentication.
6. Maintain test evidence and update this status after each verified milestone.

## 9. Evidence Rule

Mark a feature as passed only after it has been tested on the actual target and evidence has been recorded in `TEST_PLAN.md`.
