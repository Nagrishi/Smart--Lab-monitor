# Smart Lab Monitor 🏭

**An IoT-based laboratory monitoring system using ESP32, Flask, Supabase PostgreSQL and React.**

![Platform](https://img.shields.io/badge/Platform-ESP32-blue)
![Firmware](https://img.shields.io/badge/Firmware-Arduino%20%2F%20PlatformIO-orange)
![Backend](https://img.shields.io/badge/Backend-Flask-green)
![Database](https://img.shields.io/badge/Database-Supabase%20PostgreSQL-brightgreen)
![Frontend](https://img.shields.io/badge/Frontend-React-61DAFB)
![Status](https://img.shields.io/badge/Status-Under%20Development-yellow)

## Overview

Smart Lab Monitor collects laboratory environmental, electrical, gas-threshold and human-presence readings using an ESP32. Firmware handles local sensor acquisition, OLED updates and buzzer logic. Sensor data is sent over Wi-Fi to a Flask REST API hosted on Render. The backend stores records in Supabase PostgreSQL, and a React dashboard retrieves the data for monitoring and historical visualization.

**Deployed backend:** https://smart-lab-monitor-api.onrender.com  
**GitHub repository:** https://github.com/Nagrishi/Smart--Lab-monitor

## Current Features

- DHT11 temperature and humidity acquisition.
- PZEM-004T electrical measurements (voltage, current, power and energy, subject to sensor availability).
- mmWave digital presence detection.
- MQ-2 digital threshold detection (DO pin); analog AO is not connected.
- SSD1306 OLED with six rotating pages: Home, Environment, Electrical, Energy, Security and MQ-2.
- Buzzer control and local sensor monitoring.
- ESP32-to-Flask telemetry over Wi-Fi.
- Cloud persistence using Supabase PostgreSQL, with SQLite fallback support in the backend.
- React dashboard with sensor cards, charts, history and separate cloud/device status.
- Backend health endpoint and latest-reading endpoint.

## System Architecture

```mermaid
flowchart TD
    DHT[DHT11] --> ESP[ESP32]
    PZEM[PZEM-004T] --> ESP
    MM[mmWave sensor] --> ESP
    MQ[MQ-2 digital output] --> ESP
    ESP --> OLED[SSD1306 OLED]
    ESP --> BUZ[Buzzer]
    ESP -->|Wi-Fi / HTTP(S)| API[Flask API on Render]
    API --> DB[(Supabase PostgreSQL)]
    API --> FALLBACK[(SQLite fallback)]
    API -->|REST API| WEB[React dashboard]
```

## Hardware and GPIO

| Component | ESP32 connection |
|---|---|
| DHT11 data | GPIO 16 |
| OLED SDA | GPIO 21 |
| OLED SCL | GPIO 22 |
| mmWave output | GPIO 34 |
| Buzzer | GPIO 25 |
| PZEM RX | GPIO 26 |
| PZEM TX | GPIO 27 |
| MQ-2 digital output (DO) | GPIO 19 |

OLED I²C address: `0x3C`. Serial monitor baud rate: `115200`.

MQ-2 is currently used through its digital output. Do not interpret this threshold signal as calibrated gas concentration or ppm. The analog output is not currently connected.

## Firmware Timing

The current `main.cpp` schedules:
- DHT11 acquisition every 2,000 ms.
- OLED refresh every 500 ms.
- Serial status output every 2,000 ms.
- mmWave and MQ-2 digital monitoring during the main loop.

The cloud upload cadence is controlled by `cloudManagerUpdate()` in the cloud manager module, not by the DHT/OLED timers in `main.cpp`. The current configured cloud cadence is approximately 5 seconds. A 1.5-second cadence is a proposed change and is **not yet documented as implemented**.

## Software Stack

| Layer | Technology |
|---|---|
| Firmware | C++, Arduino framework, PlatformIO, ESP32 |
| Backend | Python, Flask, REST API |
| Cloud database | Supabase PostgreSQL |
| Local fallback | SQLite |
| Frontend | React, Vite, JavaScript, CSS |
| Charts / icons | Recharts, Lucide React |
| Version control | Git, GitHub |
| Backend hosting | Render |

## Repository Layout

```text
Smart--Lab-monitor/
├── backend/
│   ├── app.py
│   └── requirements.txt
├── database/
│   └── database.py
├── docs/
│   ├── API.md
│   ├── ARCHITECTURE.md
│   ├── DATA_FORMAT.md
│   ├── DATABASE.md
│   ├── HARDWARE.md
│   ├── PRD.md
│   ├── ROADMAP.md
│   ├── SETUP.md
│   ├── STATUS.md
│   ├── TEAM_RESPONSIBILITIES.md
│   └── TEST_PLAN.md
├── firmware/
│   ├── include/
│   ├── lib/
│   ├── src/
│   ├── test/
│   └── platformio.ini
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

Update this tree if the repository layout changes.

## Setup

### 1. Clone

```bash
git clone https://github.com/Nagrishi/Smart--Lab-monitor.git
cd Smart--Lab-monitor
```

### 2. Firmware

Open `firmware/` in VS Code with PlatformIO installed. Configure private Wi-Fi credentials using the private configuration mechanism already expected by the firmware; do not commit credentials.

```bash
cd firmware
pio run
pio run --target upload
pio device monitor -b 115200
```

### 3. Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

The local Flask server runs on port `5000` (check the terminal output). The deployed service is hosted at the Render URL above.

For cloud database operation, configure `DATABASE_URL` in the backend environment. Never put the database connection string in frontend code or commit it to GitHub.

### 4. Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env` for local development or configure the equivalent environment variable in the frontend hosting service:

```env
VITE_API_BASE_URL=https://smart-lab-monitor-api.onrender.com
```

For a local Flask backend, use `http://127.0.0.1:5000`. Then run:

```bash
npm run dev
```

## Backend API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Backend welcome/availability response |
| GET | `/api/health` | Backend and database health |
| POST | `/api/sensor` | Receive and store ESP32 sensor data |
| GET | `/api/sensor` | Retrieve stored sensor records (newest first; backend limits result set) |
| GET | `/api/sensor/latest` | Retrieve the newest stored record |

The currently integrated firmware uses `POST /api/sensor`. The `/api/v1/telemetry` and MQTT interfaces described in some future design discussions are not current production interfaces.

## Device and Cloud Status

The dashboard distinguishes:
- **Cloud/API status:** whether the Flask service and its database check are reachable.
- **ESP32/device status:** inferred from the age of the newest stored sensor record.

An old database record does not prove that the ESP32 is currently online. The dashboard uses recent telemetry to determine device freshness.

## Security and Safety

- Never commit Wi-Fi credentials, API keys, Supabase connection strings or private tokens.
- Keep secrets in ignored files or deployment environment variables.
- Production firmware should validate TLS certificates; temporary insecure TLS configuration is not a production security measure.
- The PZEM AC measurement side can expose hazardous mains voltage. Mains wiring and live testing must be handled by a qualified person using suitable isolation and protection.
- MQ-2 digital threshold output is not a calibrated ppm measurement.

## Roadmap

- Improve device authentication and TLS certificate validation.
- Optimize dashboard polling and cloud telemetry cadence.
- Add analog MQ-2 measurement and calibration if hardware wiring is completed.
- Improve alert event history and notification handling.
- Add automated reliability tests.
- Evaluate MQTT over TLS as a future transport.

## Project Information

**Domain:** Electronics and Communication Engineering · Embedded Systems · IoT  
**Development status:** Under active development  
**GitHub:** https://github.com/Nagrishi/Smart--Lab-monitor

⭐ If you find the project interesting, consider starring the repository.
