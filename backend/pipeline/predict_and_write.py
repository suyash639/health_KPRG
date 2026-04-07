import firebase_admin
from firebase_admin import credentials, db
from datetime import datetime
import joblib
import numpy as np
from plyer import notification
from playsound import playsound
import time
import os

# Resolve paths relative to this script's location
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# ✅ Step 1: Connect to Firebase
cred = credentials.Certificate(os.path.join(BASE_DIR, "..", "..", "config", "firebase_key.json"))
firebase_admin.initialize_app(cred, {
    'databaseURL': 'https://swasthya-tracker-default-rtdb.asia-southeast1.firebasedatabase.app/'
})

# ✅ Step 2: Load the ML model
model = joblib.load(os.path.join(BASE_DIR, "..", "ml", "models", "heart_model.pkl"))

# ✅ Track last processed key
last_processed_key = None

print("🔄 Listening for real-time sensor data...\n")

while True:
    try:
        ref = db.reference("sensorData")
        data = ref.get()

        if not data:
            print("⚠️ No sensor data found.")
            time.sleep(2)
            continue

        # Get latest entry
        latest_key = sorted(data.keys())[-1]

        # Skip if already processed
        if latest_key == last_processed_key:
            time.sleep(2)
            continue

        latest_entry = data[latest_key]
        new_hr = latest_entry.get("heartRate")
        new_ecg = latest_entry.get("ecg")

        if new_hr is None or new_ecg is None:
            print("⚠️ Missing heartRate or ECG.")
            time.sleep(2)
            continue

        # ✅ Step 4: Predict
        X_new = np.array([[new_hr]])
        prediction = model.predict(X_new)
        status = "Normal" if prediction[0] == 1 else "Anomaly"

        print(f"✅ Prediction: HR {new_hr}, ECG {new_ecg} → Status: {status}")

        # ✅ Step 5: Alert if Anomaly
        if status == "Anomaly":
            try:
                notification.notify(
                    title="🚨 Health Alert",
                    message=f"Abnormal HR: {new_hr} BPM",
                    timeout=5
                )
                playsound(os.path.join(BASE_DIR, "..", "assets", "alert.wav"))
            except Exception as e:
                print(f"⚠️ Alert failed: {e}")

        # ✅ Step 6: Push to /predictions
        result_ref = db.reference("predictions")
        result_ref.push({
            "heartRate": new_hr,
            "ecg": new_ecg,
            "status": status,
            "timestamp": datetime.now().isoformat()
        })

        # ✅ Update last processed key
        last_processed_key = latest_key

    except Exception as e:
        print(f"❌ Error: {e}")

    # Wait a bit before checking again
    time.sleep(2)