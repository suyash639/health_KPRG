# IoT — ESP32 Health Monitor Firmware

## Hardware Requirements

- **ESP32** development board
- **MAX30102** pulse oximeter / heart-rate sensor (I2C on pins 21, 22)
- **LDR / ECG analog sensor** on pin 34

## Wiring

| Component | ESP32 Pin |
|---|---|
| MAX30102 SDA | GPIO 21 |
| MAX30102 SCL | GPIO 22 |
| ECG / LDR signal | GPIO 34 (ADC) |

## Setup

1. Install **Arduino IDE** or **PlatformIO**.
2. Install the following libraries:
   - `MAX30105` (SparkFun)
   - `Firebase_ESP_Client`
3. Open `health_monitor.ino`.
4. Update WiFi credentials (`WIFI_SSID`, `WIFI_PASSWORD`).
5. Update Firebase credentials (`API_KEY`, `DATABASE_URL`).
6. Flash to your ESP32.

## Data Flow

The firmware reads heart rate (BPM) and ECG values every second and pushes them as JSON to Firebase RTDB at `/sensorData`.
