# Smart Lab Monitor 🏭

**An IoT-Based Smart Laboratory Monitoring System using ESP32, Flask, Supabase PostgreSQL and React.**

![Platform](https://img.shields.io/badge/Platform-ESP32-blue)
![Firmware](https://img.shields.io/badge/Firmware-Arduino%20%2F%20PlatformIO-orange)
![Backend](https://img.shields.io/badge/Backend-Python%20%2F%20Flask-green)
![Database](https://img.shields.io/badge/Database-Supabase%20PostgreSQL-brightgreen)
![Frontend](https://img.shields.io/badge/Frontend-React-61DAFB)
![Status](https://img.shields.io/badge/Status-Under%20Development-yellow)

## 📌 Overview

Smart Lab Monitor is an IoT-based laboratory monitoring system designed to monitor environmental conditions, electrical parameters, gas levels and human presence.

The system uses an ESP32 microcontroller to collect data from multiple sensors and transmit it to a cloud-hosted Flask backend through Wi-Fi and HTTPS.

The backend processes incoming sensor data and stores it in a Supabase PostgreSQL database. A React-based web dashboard retrieves and visualizes the information, providing monitoring, historical data analysis and device connectivity status.

The project aims to improve laboratory safety, monitoring and resource awareness through an integrated embedded and cloud-based architecture.

## 🎯 Project Objectives

- Monitor laboratory temperature and humidity.
- Measure electrical parameters using the PZEM-004T module.
- Detect human presence using a mmWave sensor.
- Detect gas threshold conditions using the MQ-2 sensor.
- Provide visual and audible alerts.
- Display sensor information locally through an OLED.
- Transmit sensor readings to a cloud backend.
- Store sensor data for historical analysis.
- Display monitoring information through a web dashboard.
- Monitor cloud connectivity and ESP32 device availability.

## ✨ Key Features

| Feature | Description |
|---|---|
| Environmental Monitoring | Temperature and humidity monitoring using DHT11 |
| Electrical Monitoring | Voltage, current, power and energy using PZEM-004T |
| Human Presence Detection | Presence detection using mmWave |
| Gas Detection | MQ-2 digital output monitoring |
| Alert System | Buzzer and sensor-based alert logic |
| OLED Display | Six-page local monitoring interface using SSD1306 |
| Wi-Fi Communication | ESP32 connects to the cloud backend |
| Cloud Backend | Flask REST API hosted on Render |
| Cloud Database | Sensor records stored in Supabase PostgreSQL |
| Web Dashboard | React-based monitoring interface |
| Historical Monitoring | Sensor history, charts and data visualization |
| Device Status | Distinguishes backend availability from ESP32 availability |

## 🏗️ System Architecture

The project follows a modular IoT architecture.

```mermaid
flowchart TD
    A[DHT11] --> ESP[ESP32]
    B[PZEM-004T] --> ESP
    C[mmWave Sensor] --> ESP
    D[MQ-2 Gas Sensor] --> ESP

    ESP --> OLED[OLED Display]
    ESP --> BUZZER[Buzzer / Alerts]

    ESP -->|Wi-Fi / HTTPS| API[Flask REST API - Render]
    API --> DB[(Supabase PostgreSQL)]
    DB --> API
    API -->|REST API| UI[React Dashboard]

    UI --> HISTORY[Sensor History]
    UI --> STATUS[Cloud and Device Status]
    UI --> CHARTS[Monitoring Charts]
```

### Data Flow

1. Sensors collect environmental, electrical, gas and presence information.
2. ESP32 processes the sensor readings.
3. Local monitoring information is displayed on the OLED.
4. The ESP32 transmits sensor data to the Flask backend.
5. Flask validates and stores the received records in Supabase PostgreSQL.
6. React retrieves sensor records through REST API endpoints.
7. The dashboard displays current readings, historical information and connectivity status.

## 🔧 Hardware Components

| Component | Purpose |
|---|---|
| ESP32-WROOM-32 | Main microcontroller |
| DHT11 | Temperature and humidity sensing |
| PZEM-004T | Electrical parameter monitoring |
| mmWave Sensor | Human presence detection |
| MQ-2 | Gas threshold detection |
| OLED SSD1306 | Local monitoring display |
| Buzzer | Audible alerts |
| LEDs | Visual status indication |
| Power Supply | System power |

## 📍 ESP32 Pin Configuration

The current firmware configuration uses the following GPIO assignments.

| Component | ESP32 GPIO |
|---|---|
| DHT11 Data | GPIO 16 |
| OLED SDA | GPIO 21 |
| OLED SCL | GPIO 22 |
| mmWave Output | GPIO 34 |
| Buzzer | GPIO 25 |
| PZEM RX | GPIO 26 |
| PZEM TX | GPIO 27 |
| MQ-2 Digital Output | GPIO 19 |

**OLED I2C address:** `0x3C`

**Serial communication baud rate:** `115200`

**Hardware notes:**
- MQ-2 currently uses its digital output (DO) for threshold-based detection.
- Analog MQ-2 readings are not currently connected.
- Verify sensor voltage compatibility and UART connections before powering the system.
- Follow appropriate electrical isolation and safety precautions when working with AC mains and the PZEM module.

## 🖥️ OLED Display Interface

The OLED interface provides six rotating monitoring pages:

| Page | Information |
|---|---|
| Home | System overview and animation |
| Environment | Temperature and humidity |
| Electrical | Voltage, current and power |
| Energy | Energy monitoring |
| Security | Human presence status |
| MQ-2 | Digital output and gas alert status |

The OLED refreshes approximately every 500 milliseconds.

## 💻 Software and Technologies

### Firmware
- C++
- Arduino Framework
- PlatformIO
- ESP32
- Wi-Fi communication
- HTTPS communication
- Modular sensor-management architecture

### Backend
- Python
- Flask
- REST API
- PostgreSQL
- SQLite local fallback
- Database connectivity and health monitoring

### Database
- Supabase
- PostgreSQL
- Sensor history storage

### Frontend
- React
- JavaScript
- CSS
- Vite
- Recharts
- Lucide React

### Development Tools
- Visual Studio Code
- PlatformIO IDE
- Git and GitHub
- Arduino ecosystem

## 📂 Project Structure

```text
Smart-Lab-Monitor/
│
├── backend/
│   ├── app.py
│   └── requirements.txt
│
├── database/
│   └── database.py
│
├── docs/
│   ├── API.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── DATA_FORMAT.md
│   ├── HARDWARE.md
│   ├── PRD.md
│   ├── ROADMAP.md
│   ├── SETUP.md
│   └── TEST_PLAN.md
│
├── firmware/
│   ├── include/
│   ├── lib/
│   ├── src/
│   ├── test/
│   └── platformio.ini
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Install the following:

- Python 3.x
- Node.js and npm
- Visual Studio Code
- PlatformIO extension
- Git
- ESP32 development board

### 1. Clone the Repository

```bash
git clone https://github.com/Nagrishi/Smart--Lab-monitor.git

cd Smart--Lab-monitor
```

### 2. Configure ESP32 Firmware

Open the firmware folder in VS Code with PlatformIO installed.

Configure your private Wi-Fi credentials using the firmware's private configuration file.

Example:

```cpp
#pragma once

#define WIFI_SSID "YOUR_WIFI_NAME"
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"
```

Keep private credentials out of GitHub.

Build the firmware:

```bash
cd firmware
pio run
```

Connect the ESP32 and upload:

```bash
pio run --target upload
```

### 3. Configure the Backend

Open a terminal in the project root:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the required environment variables for your deployment.

For cloud database connectivity, configure:

```text
DATABASE_URL=YOUR_SUPABASE_POSTGRESQL_CONNECTION_STRING
```

Run the backend locally:

```bash
python app.py
```

The local backend is available at:

```text
http://127.0.0.1:5000
```

The deployed backend is:

https://smart-lab-monitor-api.onrender.com

### 4. Configure the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Configure the API base URL using a frontend environment file named `.env`:

```env
VITE_API_BASE_URL=https://smart-lab-monitor-api.onrender.com
```

For local backend testing, use:

```env
VITE_API_BASE_URL=http://127.0.0.1:5000
```

Start the React development server:

```bash
npm run dev
```

Open the local URL printed by Vite.

**Note:** The deployed frontend must use the correct backend API URL. The Flask CORS configuration must permit the frontend origin.

## ☁️ Cloud Deployment

The current cloud architecture uses:

| Service | Technology | Purpose |
|---|---|---|
| Backend Hosting | Render | Hosts Flask REST API |
| Database | Supabase PostgreSQL | Stores sensor records |
| Frontend | React + Vite | Monitoring dashboard |
| Hardware | ESP32 | Sensor collection and data transmission |

Backend URL:

https://smart-lab-monitor-api.onrender.com

The backend uses the `DATABASE_URL` environment variable for PostgreSQL connectivity, with SQLite available as a local fallback.

## 🔌 Backend API

The Flask backend provides the following endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/api/health` | Check backend and database health |
| POST | `/api/sensor` | Receive and store sensor readings |
| GET | `/api/sensor` | Retrieve stored sensor records |
| GET | `/api/sensor/latest` | Retrieve the latest sensor reading |

### Example Sensor Data

Example JSON payload:

```json
{
  "temperature": 28.5,
  "humidity": 65.0,
  "voltage": 230.0,
  "current": 1.2,
  "power": 276.0,
  "energy": 1.5,
  "frequency": 50.0,
  "power_factor": 0.95,
  "mmwave_person_detected": 1,
  "mq2_digital": 1,
  "gas_triggered": false
}
```

The actual payload may contain additional optional sensor fields depending on sensor availability.

## 🗄️ Database Design

The deployed application uses Supabase PostgreSQL to store sensor records.

The `sensor_data` table contains monitoring information such as:

- ID
- Timestamp
- Temperature
- Humidity
- Voltage
- Current
- Power
- Energy
- Frequency
- Power factor
- MQ-2 sensor readings
- MQ-2 digital status
- Gas alert status
- mmWave presence status
- Temperature warning status
- Buzzer status

The backend also supports SQLite as a local database fallback.

Sensor records are retrieved in newest-first order for dashboard monitoring.

## 📊 Dashboard Monitoring

The React dashboard provides:

- Environmental monitoring.
- Electrical parameter monitoring.
- MQ-2 gas detection status.
- Human presence monitoring.
- Sensor history and charts.
- Backend health status.
- ESP32 device connectivity status.
- Automatic dashboard data refresh.

The dashboard distinguishes between:

**Cloud Status:** Whether the backend API is reachable.

**ESP32 Status:** Whether recent sensor data is being received from the device.

Old database records may remain available for historical analysis even when the ESP32 is disconnected.

## 🔐 Security Considerations

- Keep Wi-Fi credentials in private configuration files.
- Store database connection strings in environment variables.
- Never commit API tokens, passwords or private keys.
- Keep local database files and backups out of Git tracking.
- Use HTTPS for cloud communication.
- Validate TLS certificates in production firmware.
- Configure appropriate database access permissions.
- Consider device authentication before wider deployment.

## 🚀 Future Improvements

- [ ] Optimize cloud data upload interval.
- [ ] Improve real-time dashboard updates.
- [ ] Add secure ESP32 device authentication.
- [ ] Implement automated gas and safety notifications.
- [ ] Add user authentication and role-based access.
- [ ] Improve historical analytics and reporting.
- [ ] Add analog MQ-2 gas readings.
- [ ] Improve power consumption monitoring.
- [ ] Add advanced device diagnostics.
- [ ] Improve cloud deployment and reliability.

## 🧪 Testing

The project includes separate firmware, backend and hardware testing documentation.

Refer to:

- `docs/TEST_PLAN.md`
- `docs/HARDWARE.md`
- `docs/SETUP.md`

Hardware readings, cloud communication and system behavior should be validated on the actual connected devices before production use.

## 🤝 Contribution

Contributions, suggestions and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test your changes.
5. Submit a pull request.

Please do not include passwords, API tokens or private database files in contributions.

## 👨‍💻 Project Information

**Project:** Smart Lab Monitor

**GitHub:** [Nagrishi](https://github.com/Nagrishi)

**Repository:** [Smart Lab Monitor](https://github.com/Nagrishi/Smart--Lab-monitor)

**Domain:** Electronics and Communication Engineering | Embedded Systems | IoT

**Development Status:** Under Development

---

⭐ If you find this project interesting, consider giving the repository a star!

*Built as an engineering project exploring embedded systems, IoT communication, sensor integration, cloud computing and full-stack development.*