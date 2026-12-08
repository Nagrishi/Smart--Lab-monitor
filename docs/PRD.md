# Product Requirements Document — Smart Lab Monitor

## 1. Product Overview

Smart Lab Monitor is an IoT laboratory monitoring prototype. It combines ESP32 sensor acquisition, local display and alert logic, cloud telemetry storage, and a React dashboard.

The current implementation monitors temperature, humidity, electrical parameters, digital human presence and MQ-2 threshold state. It is intended to improve laboratory awareness and provide remote access to recent and historical readings.

## 2. Problem Statement

Laboratory equipment may remain powered when not required, and environmental or gas-related conditions may require attention. Manual observation does not provide continuous sensor logging or convenient historical access.

Smart Lab Monitor aims to support continuous monitoring and remote visibility. It is a monitoring aid, not a certified life-safety system.

## 3. Current Product Scope

- ESP32-based sensor acquisition.
- DHT11 temperature and humidity monitoring.
- PZEM-004T electrical monitoring.
- mmWave digital presence detection.
- MQ-2 digital threshold indication.
- SSD1306 OLED local display.
- Buzzer control.
- Wi-Fi telemetry to Flask.
- Render-hosted Flask backend.
- Supabase PostgreSQL cloud persistence, with SQLite fallback.
- React dashboard, charts and sensor history.
- Separate cloud API and device-freshness status.

## 4. Users

- Electronics laboratory students.
- Laboratory technicians and staff.
- Faculty members and supervisors.

## 5. Functional Requirements

| ID | Requirement | Current status |
|---|---|---|
| FR-01 | Read temperature and humidity from DHT11 | Implemented in prototype |
| FR-02 | Read electrical measurements from PZEM-004T | Integrated; validate readings in test plan |
| FR-03 | Read mmWave presence output | Integrated; validate detection behavior |
| FR-04 | Read MQ-2 digital threshold output | Integrated |
| FR-05 | Display sensor information on OLED | Implemented; six rotating pages |
| FR-06 | Control buzzer based on firmware conditions | Implemented in firmware; full alert validation required |
| FR-07 | Send sensor data to Flask using Wi-Fi | Demonstrated |
| FR-08 | Persist cloud records in Supabase PostgreSQL | Integrated in deployed backend |
| FR-09 | Retain SQLite fallback | Supported by backend |
| FR-10 | Display current and historical readings in React | Implemented |
| FR-11 | Show backend/database health | Implemented through health API |
| FR-12 | Infer device availability from recent telemetry | Implemented in dashboard |
| FR-13 | Device authentication | Future hardening / verify current deployment |
| FR-14 | MQTT over TLS | Future |
| FR-15 | OTA firmware updates | Future |
| FR-16 | Analog MQ-2 measurement and calibration | Future; AO currently not connected |

## 6. Non-Functional Requirements

### Reliability
- Local sensor monitoring should continue during Wi-Fi or backend failure.
- A failed sensor read must not be shown as a valid zero.
- Cloud errors must not block local display and alert processing.

### Performance
- DHT11 acquisition currently runs every 2 seconds.
- OLED refresh currently runs every 500 ms.
- Cloud upload currently runs at approximately 5 seconds; a 1.5-second target is proposed but not implemented.
- Dashboard refresh should avoid unnecessary full-history requests where possible.

### Security
- Do not commit credentials.
- Use HTTPS for deployed communication.
- Validate TLS certificates in production firmware.
- Keep database credentials on the backend.
- Add robust device authentication before wider deployment.

### Maintainability
- Keep firmware managers modular.
- Keep API payload fields and units documented.
- Keep implemented features separate from planned features.

## 7. Alert and Data Interpretation

- MQ-2 digital output indicates whether the module's comparator threshold is asserted.
- It is not a calibrated gas concentration measurement.
- The current observed wiring reports GPIO 19 LOW as gas threshold alert and HIGH as normal.
- Presence alone does not prove energy wastage. Any future energy-wastage logic must combine occupancy, power baseline and a configured duration.
- Thresholds must be tested and documented on the actual hardware.

## 8. Constraints and Exclusions

- The current environmental sensor is DHT11, not DHT22.
- MQ-2 analog AO is not connected.
- The dashboard is a monitoring interface, not a certified safety alarm system.
- MQTT, OTA, local web server/mDNS and advanced energy-wastage rules are not current confirmed features.

## 9. Acceptance Criteria

A release milestone should be accepted only when:
1. Firmware builds and uploads.
2. Connected sensors produce plausible readings.
3. ESP32 telemetry reaches the Flask endpoint.
4. Backend stores the received record in the configured database.
5. React displays the received data.
6. Cloud and device status are distinguished correctly.
7. Failure cases are recorded in `TEST_PLAN.md`.
