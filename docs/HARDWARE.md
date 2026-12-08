# Hardware Design and Interface — Smart Lab Monitor

## 1. Current Prototype

The current ESP32 prototype uses the following connected modules:

| Component | Function | Interface |
|---|---|---|
| ESP32-WROOM-32 / DevKit | Main controller | — |
| DHT11 | Temperature and humidity | Digital |
| PZEM-004T | Voltage, current, power and energy | UART |
| mmWave sensor | Presence detection | Digital output |
| MQ-2 module | Gas threshold indication | Digital output (DO) |
| SSD1306 OLED | Local display | I²C |
| Buzzer | Audible alert | GPIO |

Do not replace DHT11 with DHT22 or identify the mmWave model as LD2410 in documentation unless the hardware is physically confirmed and tested.

## 2. Verified Firmware Pin Map

| Signal | ESP32 GPIO |
|---|---:|
| DHT11 data | 16 |
| OLED SDA | 21 |
| OLED SCL | 22 |
| mmWave digital output | 34 |
| Buzzer | 25 |
| PZEM RX | 26 |
| PZEM TX | 27 |
| MQ-2 digital output (DO) | 19 |

OLED I²C address: `0x3C`. Serial baud rate: `115200`.

For UART, confirm the PZEM module's TX/RX cross-connection and voltage compatibility against the actual board and module documentation.

## 3. Sensor Notes

### DHT11
- Current temperature/humidity sensor.
- Firmware schedules reads every 2,000 ms.
- A failed read must be treated as invalid, not as a real zero.

### PZEM-004T
- Used for electrical measurements.
- Firmware module manages the UART connection.
- Validate readings against suitable reference equipment.
- The AC measurement side can involve hazardous mains voltage. Installation and live testing must be done by a qualified person using appropriate isolation, enclosure and protection.

### mmWave
- Digital presence signal is read on GPIO 34.
- Confirm exact module model and output polarity from the hardware label/datasheet.
- Test presence and absence conditions in the actual installation.

### MQ-2
- Current firmware uses DO on GPIO 19.
- Observed logic in the current setup: GPIO 19 LOW (`0`) corresponds to threshold asserted / gas alert; HIGH (`1`) corresponds to normal.
- AO is not connected. Therefore analog ADC and voltage measurements are unavailable.
- Digital threshold output is not a calibrated ppm measurement.
- Module warm-up, potentiometer setting and environmental conditions affect behavior.

### OLED
- SSD1306, 128×64, I²C address `0x3C`.
- Firmware rotates six pages: Home, Environment, Electrical, Energy, Security and MQ-2.
- Refresh interval in `main.cpp`: 500 ms.

### Buzzer
- Controlled through GPIO 25 by the buzzer manager.
- Validate alert patterns and safe electrical drive requirements on the actual circuit.

## 4. Firmware Timing

| Task | Current interval / behavior |
|---|---|
| DHT11 read | 2,000 ms |
| OLED refresh | 500 ms |
| Serial status print | 2,000 ms |
| mmWave read | Main loop |
| MQ-2 digital read | Main loop |
| Cloud upload | Controlled by cloud manager; approximately 5 seconds currently |

The proposed 1.5-second cloud upload interval is not yet implemented. Do not shorten DHT11 sampling simply to increase cloud update frequency; the cloud manager can publish the latest cached values independently.

## 5. Power and Wiring Safety

- Verify ESP32 and sensor supply voltage requirements.
- Verify common ground where required by the interface.
- Confirm UART logic-level compatibility.
- Do not power a module from an ESP32 pin unless the pin and load current are suitable.
- Use suitable protection and stable power for the ESP32 and peripherals.
- Do not work on exposed mains wiring.
- Do not charge or use lithium cells without a correctly rated protection and charging design.

## 6. Hardware Validation Checklist

- [ ] Confirm ESP32 stable boot and power.
- [ ] Confirm DHT11 readings and failed-read handling.
- [ ] Confirm OLED address, display and all six pages.
- [ ] Confirm PZEM UART readings using safe test conditions.
- [ ] Confirm mmWave presence behavior.
- [ ] Confirm MQ-2 DO polarity and alert behavior.
- [ ] Document that MQ-2 AO is not connected.
- [ ] Confirm buzzer behavior.
- [ ] Confirm Wi-Fi and cloud operation.
- [ ] Test local monitoring during network loss.
