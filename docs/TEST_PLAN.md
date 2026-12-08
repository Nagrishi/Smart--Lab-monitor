# Smart Lab Monitor — Test Plan

## 1. Purpose

Verify the current integrated prototype across hardware, firmware, cloud API, database and React dashboard. A test must not be marked Passed until it has actually been executed and evidence has been recorded.

## 2. Status Convention

| Status | Meaning |
|---|---|
| Not Started | Not executed |
| In Progress | Currently executing |
| Passed | Expected result observed and evidence recorded |
| Failed | Actual result did not meet expectation |
| Blocked | Dependency prevents execution |

## 3. Sensor Tests

| ID | Component | Procedure | Expected result | Status |
|---|---|---|---|---|
| SEN-01 | DHT11 | Read repeatedly | Plausible temperature/humidity; invalid read detected | Not Started |
| SEN-02 | PZEM | Compare readings with suitable reference equipment | Plausible voltage/current/power/energy and confirmed units | Not Started |
| SEN-03 | mmWave | Test occupied and unoccupied states | Presence output changes as expected | Not Started |
| SEN-04 | MQ-2 DO | Observe GPIO 19 in normal and threshold conditions | LOW means alert and HIGH means normal for current wiring | Not Started |
| SEN-05 | MQ-2 AO | Check analog path | Document as unavailable until AO is wired | Blocked |
| SEN-06 | OLED | Observe all six pages | Home, Environment, Electrical, Energy, Security and MQ-2 render | Not Started |
| SEN-07 | Buzzer | Trigger relevant firmware conditions | Buzzer follows configured logic | Not Started |

Safety: PZEM mains-side wiring and live testing must be performed by a qualified person using appropriate isolation, enclosure and protection.

MQ-2 DO is a threshold output, not calibrated ppm. Do not use hazardous gas exposure as an informal test method.

## 4. Firmware Tests

| ID | Procedure | Expected result | Status |
|---|---|---|---|
| FW-01 | Power on ESP32 | Stable boot without unexpected reset | Not Started |
| FW-02 | Build with `pio run` | Build succeeds | Not Started |
| FW-03 | Upload firmware | Correct board receives firmware | Not Started |
| FW-04 | Observe serial output | Sensor and system status are reported | Not Started |
| FW-05 | Disconnect Wi-Fi | Local sensor monitoring and OLED continue | Not Started |
| FW-06 | Restore Wi-Fi | Cloud communication resumes | Not Started |
| FW-07 | Stop backend temporarily | Local loop and local alert logic continue | Not Started |

## 5. Cloud and API Tests

| ID | Procedure | Expected result | Status |
|---|---|---|---|
| API-01 | GET `/api/health` | Backend/database health response is correct | Not Started |
| API-02 | POST telemetry from ESP32 to `/api/sensor` | Backend accepts and stores record | Not Started |
| API-03 | GET `/api/sensor/latest` | Returns newest record | Not Started |
| API-04 | GET `/api/sensor` | Returns history newest first | Not Started |
| API-05 | Send optional MQ-2 digital fields | `mq2_digital` and `gas_triggered` persist correctly | Not Started |
| API-06 | Omit unavailable analog MQ-2 fields | Backend does not treat missing AO as a real measurement | Not Started |
| API-07 | Interrupt network/backend | Firmware remains operational and handles failed request | Not Started |

The current integrated route is `/api/sensor`. Do not test `/api/v1/telemetry` as a current feature unless it has been implemented separately.

## 6. Database Tests

| ID | Procedure | Expected result | Status |
|---|---|---|---|
| DB-01 | Submit valid sensor record | New record is inserted | Not Started |
| DB-02 | Query latest endpoint after insert | Newest record is returned | Not Started |
| DB-03 | Restart backend and query records | Previously stored records remain available | Not Started |
| DB-04 | Check timestamp | Database timestamp is present and parseable | Not Started |
| DB-05 | Test PostgreSQL connectivity | Health endpoint reports database connectivity accurately | Not Started |
| DB-06 | Test SQLite fallback configuration | Local fallback operates as configured | Not Started |

## 7. Dashboard Tests

| ID | Procedure | Expected result | Status |
|---|---|---|---|
| UI-01 | Open dashboard | Main dashboard loads | Not Started |
| UI-02 | Compare displayed readings with latest API record | Values match | Not Started |
| UI-03 | Open sensor history | Historical records and charts render | Not Started |
| UI-04 | Disconnect ESP32 but leave backend running | Cloud remains available while device becomes stale/offline after timeout | Not Started |
| UI-05 | Stop backend | Dashboard indicates API/cloud failure | Not Started |
| UI-06 | Restore backend and ESP32 | Dashboard recovers on subsequent refresh | Not Started |
| UI-07 | Inspect MQ-2 display | Digital state and gas alert are represented correctly | Not Started |

## 8. Timing and Load Tests

Current known timings:
- DHT11 read: 2,000 ms.
- OLED refresh: 500 ms.
- Serial status: 2,000 ms.
- Cloud upload: approximately 5 seconds, configured in cloud manager.
- Dashboard refresh: approximately 5 seconds in current App.jsx implementation.

Proposed optimization:
- Evaluate cloud upload at 1,500 ms.
- Keep DHT11 acquisition at its supported interval and reuse cached readings.
- Evaluate dashboard polling separately; prefer latest-record endpoint for current status rather than downloading full history every 1.5 seconds.
- Measure API response time, database insert rate and device stability before adopting the faster cadence.

At 5-second intervals, nominal upload rate is about 12 records/minute. At 1.5-second intervals, it is about 40 records/minute per device. This is an approximate rate assuming continuous operation.

| ID | Procedure | Expected result | Status |
|---|---|---|---|
| TIM-01 | Measure actual cloud upload interval | Matches configured timer | Not Started |
| TIM-02 | Run sustained upload test | No resets or unacceptable request failures | Not Started |
| TIM-03 | Compare 5s and 1.5s backend load | Load remains acceptable | Not Started |
| TIM-04 | Measure dashboard polling load | No unnecessary history downloads at high frequency | Not Started |

## 9. Future Tests

- MQTT over TLS connection and reconnect.
- Device authentication.
- TLS certificate validation.
- Versioned telemetry endpoint.
- OTA updates.
- Advanced alert-event history.

These remain future tests until the corresponding feature is implemented.
