# 🏥 IoT Health Monitoring System

Real-time health monitoring using **ESP32 + MAX30102** sensor, **Firebase Realtime Database**, and a **Python ML pipeline** with anomaly detection.

## Architecture

```
ESP32 (Sensor)  →  Firebase RTDB  →  Python Pipeline  →  Predictions + Alerts
     ↑                                    ↑
 health_monitor.ino              IsolationForest ML Model
```

## Project Structure

```
Health_kPGR/
├── backend/          # Python pipeline & ML
│   ├── assets/       # Alert sounds
│   ├── ml/           # Model training, data, and saved models
│   ├── pipeline/     # Data fetch, prediction, GPS simulation
│   └── run_all_backend.py
├── frontend/         # Web dashboard (planned)
├── iot/              # ESP32 Arduino firmware
├── config/           # Firebase credentials & env config
├── .gitignore
└── README.md
```

## Quick Start

### 1. IoT Device
See [iot/README.md](iot/README.md) for wiring and firmware upload instructions.

### 2. Backend
```bash
cd backend
pip install -r requirements.txt
python run_all_backend.py
```

### 3. Frontend
See [frontend/README.md](frontend/README.md) — coming soon.

## Pipeline Scripts

| Script | Purpose |
|---|---|
| `fetch_data_from_firebase.py` | Pulls sensor data from Firebase → saves to `heart_ecg_data.txt` |
| `train_model.py` | Trains an IsolationForest anomaly detection model |
| `predict_and_write.py` | Real-time prediction loop with desktop alerts |
| `fake_gps_sender.py` | Simulates GPS coordinates pushed to Firebase |
| `run_all_backend.py` | Orchestrates all pipeline scripts concurrently |
