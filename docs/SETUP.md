# Development and Deployment Setup — Smart Lab Monitor

## 1. Current Stack

- Windows / VS Code development environment.
- PlatformIO and ESP32 Arduino framework.
- Python and Flask backend.
- Render-hosted backend.
- Supabase PostgreSQL cloud database.
- SQLite fallback for local backend operation.
- React + Vite frontend.

## 2. Clone the Repository

```bash
git clone https://github.com/Nagrishi/Smart--Lab-monitor.git
cd Smart--Lab-monitor
```

Open the repository root in VS Code.

## 3. Firmware Setup

Open the `firmware/` directory as a PlatformIO project. Confirm `platformio.ini` and the required private Wi-Fi configuration are present.

Do not commit Wi-Fi credentials or private keys.

Build:

```powershell
cd firmware
pio run
```

Upload:

```powershell
pio run --target upload
```

Serial monitor:

```powershell
pio device monitor -b 115200
```

The firmware uses the ESP32 DevKit / ESP32-WROOM-32 configuration. Verify the selected COM port before upload.

## 4. Backend Setup

From the repository root:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

For local SQLite fallback, run the backend without a PostgreSQL `DATABASE_URL` if that is how the current backend configuration selects SQLite.

For PostgreSQL, configure `DATABASE_URL` in the environment. Do not place credentials in source code or commit them.

Run locally:

```powershell
python app.py
```

The local service is expected on port `5000`; confirm the actual startup message.

Deployed backend:

`https://smart-lab-monitor-api.onrender.com`

## 5. Frontend Setup

From the repository root:

```powershell
cd frontend
npm install
```

Create `frontend/.env` for local development:

```env
VITE_API_BASE_URL=https://smart-lab-monitor-api.onrender.com
```

For local Flask testing:

```env
VITE_API_BASE_URL=http://127.0.0.1:5000
```

Run:

```powershell
npm run dev
```

The browser URL is printed by Vite. If frontend and backend run on separate origins, Flask CORS must allow the frontend origin.

## 6. Current API Endpoints

| Method | Route | Purpose |
|---|---|---|
| GET | `/` | Backend availability / welcome |
| GET | `/api/health` | Backend and database health |
| POST | `/api/sensor` | ESP32 telemetry submission |
| GET | `/api/sensor` | Sensor history |
| GET | `/api/sensor/latest` | Latest record |

## 7. ESP32 to Local Backend

If ESP32 should send data to Flask running on the development computer:

1. Connect computer and ESP32 to the same trusted Wi-Fi network.
2. Run `ipconfig` and identify the computer's local IPv4 address.
3. Configure the firmware backend URL to use that LAN address, not `127.0.0.1`.
4. Ensure Flask listens on an interface reachable on the LAN.
5. Permit the port only on a trusted private network.

`127.0.0.1` refers to the device making the request; it is not the computer's LAN address from the ESP32's perspective.

## 8. Runtime Intervals

Current `main.cpp` intervals:
- DHT11: 2,000 ms.
- OLED: 500 ms.
- Serial status: 2,000 ms.

Cloud upload timing is configured in the cloud manager. Current cadence is approximately 5 seconds. A 1.5-second target is under consideration and is not yet part of the verified setup.

## 9. Troubleshooting

### ESP32 not detected
- Check USB data cable and driver.
- Check COM port and close other serial monitor applications.

### Firmware upload fails
- Confirm PlatformIO board selection.
- Confirm port selection and boot mode.
- Run `pio run` before upload and inspect full error output.

### Backend does not start
- Activate the correct virtual environment.
- Install `requirements.txt`.
- Check port 5000 and inspect traceback.

### ESP32 cannot reach backend
- Confirm Wi-Fi connection.
- Check backend URL and route.
- For local testing, use the computer's LAN IP rather than localhost.
- Check firewall and CORS only where applicable.

### Dashboard shows no data
- Check `/api/health`.
- Check `/api/sensor/latest`.
- Check browser network errors and `VITE_API_BASE_URL`.
- Confirm ESP32 is uploading successfully.

### Device appears offline
- Check whether a new record is being inserted.
- Old records remain in the database and do not indicate current device connectivity.

## 10. Security

- Never commit Wi-Fi passwords, API keys or database connection strings.
- Do not expose Flask debug mode publicly.
- Use HTTPS in deployment.
- Validate TLS certificates in production firmware.
- Keep Supabase credentials on the backend only.
