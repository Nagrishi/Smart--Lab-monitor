# Development Roadmap — Smart Lab Monitor

## Guiding Principle

Develop incrementally. Preserve working firmware, backend and dashboard behavior while improving one subsystem at a time. A task is complete only after implementation and a recorded test.

## Phase 1 — Prototype Integration (Current foundation)

- [x] ESP32 PlatformIO project.
- [x] Modular firmware managers.
- [x] DHT11 acquisition.
- [x] OLED SSD1306 display.
- [x] mmWave digital input.
- [x] MQ-2 digital output monitoring.
- [x] PZEM manager integration.
- [x] Wi-Fi connectivity.
- [x] Flask telemetry endpoint `/api/sensor`.
- [x] ESP32-to-backend data transmission demonstrated.
- [x] Render backend deployment.
- [x] Supabase PostgreSQL integration in deployed backend.
- [x] SQLite fallback support.
- [x] React dashboard and sensor history.
- [x] Cloud health and device-freshness indicators.

## Phase 2 — Verify and Stabilize Current System

- [ ] Verify all sensor values against reference measurements.
- [ ] Confirm exact PZEM energy units and field mapping.
- [ ] Test mmWave detection range and false positives.
- [ ] Test MQ-2 DO threshold behavior and module warm-up.
- [ ] Verify OLED page content and transitions.
- [ ] Test buzzer behavior for each relevant condition.
- [ ] Test firmware behavior during Wi-Fi loss and recovery.
- [ ] Verify cloud inserts and timestamps.
- [ ] Verify dashboard stale-device detection.
- [ ] Record repeatable evidence in `TEST_PLAN.md`.

## Phase 3 — Telemetry and Performance Optimization

- [ ] Review `cloud_manager.cpp` upload timer.
- [ ] Evaluate changing upload cadence from approximately 5 seconds to 1.5 seconds.
- [ ] Keep DHT11 sampling at its supported interval; publish cached readings if cloud cadence is faster.
- [ ] Measure backend request latency and database write volume.
- [ ] Optimize dashboard polling using `/api/sensor/latest` for current status.
- [ ] Keep history fetching less frequent or on the history view.
- [ ] Test Render and Supabase load before adopting a shorter interval.

## Phase 4 — Reliability and Security

- [ ] Replace temporary insecure TLS behavior with certificate validation.
- [ ] Add device authentication.
- [ ] Add retry/backoff and clear network error handling.
- [ ] Test database outage and recovery.
- [ ] Add automated API tests.
- [ ] Review secret management and CORS configuration.

## Phase 5 — Sensor Improvements

- [ ] Connect MQ-2 analog AO if analog monitoring is required.
- [ ] Establish calibration procedure before reporting any gas concentration.
- [ ] Confirm exact mmWave model and document its interface.
- [ ] Evaluate DHT22 only if an upgrade is required.
- [ ] Improve sensor invalid-data handling and diagnostics.

## Phase 6 — Future Architecture

- [ ] Design and implement versioned telemetry endpoint only when needed.
- [ ] Evaluate MQTT over TLS.
- [ ] Add device registry and explicit last-seen tracking.
- [ ] Add structured alert-event storage.
- [ ] Evaluate OTA updates.
- [ ] Evaluate low-power operation.

## Completion Rule

Do not mark planned tasks complete because they appear in documentation or because code compiles. Require an end-to-end test and evidence.
