# Database Design — Smart Lab Monitor

## 1. Current Database Architecture

The deployed Flask backend uses Supabase PostgreSQL through the `DATABASE_URL` environment variable. SQLite remains available as a local fallback.

```text
ESP32
  |
  v
Flask API (Render)
  |
  v
Database selection
  |---------------------|
  v                     v
Supabase PostgreSQL    SQLite fallback
(deployed)             (local / fallback)
```

The React frontend accesses records only through Flask endpoints. It must never connect directly to PostgreSQL.

## 2. Current Storage Behavior

The backend inserts a sensor record for each accepted `POST /api/sensor` request. PostgreSQL assigns a timestamp using a database default when the insert does not provide one.

Current read behavior:
- `GET /api/sensor`: selects records ordered by descending `id`, limited to the newest 1,000.
- `GET /api/sensor/latest`: selects the newest row ordered by descending `id`, limit 1.
- `GET /api/health`: checks database connectivity.

The deployed schema contains sensor columns for environmental, electrical, presence and MQ-2 data. The current backend also supports MQ-2 fields including digital status and gas-trigger status; analog fields may be null when AO is not connected.

## 3. Core Data Fields

Exact column names should be verified against the live database schema and current `backend/app.py`. The logical record includes:

| Data group | Fields |
|---|---|
| Record metadata | `id`, `timestamp` |
| Environment | temperature, humidity |
| Electrical | voltage, current, power, energy, frequency, power factor |
| Presence | mmWave/presence state |
| MQ-2 | analog ADC and voltage (nullable), digital output, gas-trigger state |
| Alerts / outputs | temperature warning, buzzer state and related status fields |

Do not assume a separate `devices`, `telemetry` or `alerts` relational table exists unless it has been created in the deployed database.

## 4. Timestamp and Ordering

- PostgreSQL uses a timestamp-with-time-zone field with a database-generated default.
- The backend returns records newest first using descending record ID.
- The dashboard uses the newest record timestamp to estimate ESP32 freshness.
- Store and compare timestamps consistently; account for timezone offsets when parsing in the browser.

## 5. SQLite Fallback

SQLite is retained as a fallback/local development database. It is file-based and does not require a separate server process.

The backend's database selection depends on its configuration. Do not delete existing local database files during development.

## 6. Security

- Keep `DATABASE_URL` in Render environment variables or a private local environment file.
- Never commit database credentials or database files.
- Do not expose database credentials to React.
- Restrict Supabase database access to the backend.
- Use TLS for deployed connections.

## 7. Future Database Improvements

- Add explicit device identity and last-seen tracking.
- Add message IDs and duplicate protection if reliable device-side IDs are introduced.
- Consider separate alert-event storage.
- Add indexes based on measured query patterns.
- Add retention and backup policies.
- Migrate only after schema and data migration tests are complete.

These are future design improvements, not claims about the current schema.
