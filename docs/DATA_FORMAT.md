# Smart Lab Monitor — Current Telemetry Data Format

## 1. Purpose

This document describes the current prototype JSON data exchanged between ESP32 firmware and the Flask endpoint `POST /api/sensor`.

The current prototype uses a flat JSON object. A separate versioned nested schema may be introduced later, but it is not the current integrated contract.

## 2. Current Prototype Payload

Representative payload:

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

The actual firmware may omit optional fields when the relevant sensor is unavailable. The precise field list should be kept synchronized with `cloud_manager.cpp` and backend parsing.

## 3. Field Reference

| Field | Type | Unit / meaning | Availability |
|---|---|---|---|
| `temperature` | Number | °C | DHT11 |
| `humidity` | Number | %RH | DHT11 |
| `voltage` | Number | V | PZEM |
| `current` | Number | A | PZEM |
| `power` | Number | W | PZEM |
| `energy` | Number | PZEM energy reading; confirm unit from library/firmware | PZEM |
| `frequency` | Number | Hz | If supplied by PZEM/library |
| `power_factor` | Number | 0–1 | If supplied by PZEM/library |
| `presence` | Boolean or integer | Human presence state | mmWave |
| `mq2_digital` | Integer | Digital output level: 0 or 1 | MQ-2 DO |
| `gas_triggered` | Boolean | Threshold alert derived from MQ-2 DO | MQ-2 manager |
| `mq2_adc` | Number or null | Raw ADC counts | Not currently available; AO not connected |
| `mq2_voltage` | Number or null | Analog voltage | Not currently available; AO not connected |
| `buzzer_on` | Boolean or integer | Buzzer output state | If included |
| `temperature_warning` | Boolean or integer | Temperature warning state | If included |

Do not assume that every optional field is present in every message.

## 4. MQ-2 Interpretation

The current prototype reads the MQ-2 digital output on GPIO 19:
- `0`: threshold output asserted; firmware reports gas alert.
- `1`: threshold output not asserted; firmware reports normal.

The exact comparator behavior depends on the module's potentiometer and wiring. The analog AO output is not connected in the current build. Digital threshold state is not a gas concentration measurement and must not be expressed as ppm.

## 5. Timestamp

The backend assigns a database timestamp when it inserts the record. The ESP32 prototype payload does not currently need to provide the canonical database timestamp. The dashboard uses the stored timestamp to calculate data freshness.

## 6. Data Quality Rules

- Do not convert failed sensor reads into believable zero measurements.
- Treat unavailable sensor fields as absent or null according to the backend's supported behavior.
- Distinguish digital states from analog measurements.
- Preserve measurement units.
- Do not infer calibrated gas concentration from MQ-2 digital or raw ADC values.
- Check actual backend schema and firmware serialization before adding new fields.

## 7. Future Versioned Schema

The following fields are a possible future envelope, not the current firmware contract:

- `schema_version`
- `device_id`
- `message_id`
- `timestamp`
- `sensors`
- `status`
- `alerts`

Introduce this only with coordinated firmware, API, database and dashboard changes. Maintain backward compatibility with `/api/sensor` until the replacement is tested.
