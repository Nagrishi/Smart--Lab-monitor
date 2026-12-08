# Smart Lab Monitor — Backend API

## 1. Purpose and Current Integration

This document describes the API currently used by the ESP32 firmware and React dashboard.

- Backend: Python / Flask.
- Hosting: Render.
- Cloud database: Supabase PostgreSQL through the backend database connection.
- Local fallback: SQLite.
- Data format: JSON over HTTP(S).

Base URL (deployed): `https://smart-lab-monitor-api.onrender.com`

The current firmware uses `POST /api/sensor`. Do not use the proposed `/api/v1/telemetry` route unless it is separately implemented and tested.

## 2. Current Endpoints

| Method | Endpoint | Consumer | Purpose |
|---|---|---|---|
| GET | `/` | Browser / diagnostics | Backend welcome or availability response |
| GET | `/api/health` | Dashboard / diagnostics | Backend and database health |
| POST | `/api/sensor` | ESP32 | Submit sensor readings |
| GET | `/api/sensor` | React dashboard | Retrieve sensor history |
| GET | `/api/sensor/latest` | React dashboard / diagnostics | Retrieve latest sensor record |

## 3. POST `/api/sensor`

Receives a JSON object containing available sensor readings and status fields. The currently deployed prototype accepts the flat sensor payload used by the firmware.

Representative fields include:

| Field | Meaning |
|---|---|
| `temperature` | Temperature in °C |
| `humidity` | Relative humidity in % |
| `voltage` | Voltage in V |
| `current` | Current in A |
| `power` | Active power in W |
| `energy` | Energy value as reported by PZEM firmware |
| `frequency` | Frequency in Hz, if available |
| `power_factor` | Power factor, if available |
| `presence` / `mmwave_person_detected` | Presence state, depending on firmware payload key |
| `mq2_digital` | MQ-2 digital output state |
| `gas_triggered` | Gas threshold state |
| `mq2_adc` | Optional analog value; currently unavailable when AO is not wired |
| `mq2_voltage` | Optional analog voltage; currently unavailable when AO is not wired |
| `buzzer_on` | Buzzer state, if included |
| `temperature_warning` | Temperature warning state, if included |

The exact set of keys depends on the current firmware payload. Optional or unavailable measurements should not be fabricated as valid readings.

Successful ESP32 requests have been observed returning HTTP `201` with a message similar to `Sensor data saved`.

### Example prototype payload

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
  "presence": true,
  "mq2_digital": 1,
  "gas_triggered": false
}
```

This is an illustrative example, not a guarantee that every field is sent on every request.

## 4. GET `/api/sensor`

Returns stored sensor records as a JSON array. The backend query orders records by descending database ID and limits the result set to the newest 1,000 records. Therefore, the newest record is normally at index `0`.

The React dashboard uses this endpoint for sensor history and charts.

## 5. GET `/api/sensor/latest`

Returns the newest stored sensor record. This endpoint is suitable for current-reading use cases where downloading the complete history is unnecessary.

## 6. GET `/api/health`

Checks backend availability and database connectivity. A successful response indicates the backend can reach its configured database. It does **not** prove that the ESP32 is currently connected or sending fresh readings.

## 7. Error Handling

Clients should check HTTP status codes and handle failed requests without stopping local sensor monitoring. The exact response body and status codes are determined by the deployed Flask implementation; do not assume that all planned validation codes are already implemented.

## 8. Data and Timestamp Behavior

The backend stores a database-generated timestamp when a sensor record is inserted. For PostgreSQL, the table uses a timestamp with time zone and a database default. The dashboard uses the newest record timestamp to estimate how recently the device reported.

## 9. Security

- Keep database credentials on the backend only.
- Do not embed Supabase credentials or private API keys in React.
- Use HTTPS for deployed communication.
- Firmware should validate the server certificate in production.
- Device authentication is a future hardening task unless separately implemented in the current backend.

## 10. Future API Design — Not Yet Current

The following are design candidates, not current integrated routes:
- `POST /api/v1/telemetry`
- `GET /api/v1/latest`
- `GET /api/v1/history`
- `GET /api/v1/status`
- MQTT over TLS topics such as `smartlab/{device_id}/telemetry`

Only mark these as implemented after backend and firmware integration tests pass.
