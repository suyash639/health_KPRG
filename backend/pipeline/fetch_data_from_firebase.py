import firebase_admin
from firebase_admin import credentials, db
import os

# Resolve paths relative to this script's location
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

cred = credentials.Certificate(os.path.join(BASE_DIR, "..", "..", "config", "firebase_key.json"))
firebase_admin.initialize_app(cred, {
    'databaseURL': 'https://swasthya-tracker-default-rtdb.asia-southeast1.firebasedatabase.app/'
})

ref = db.reference("sensorData")
data = ref.get()

if not data:
    print("⚠️ No sensor data found.")
    exit()

heart_rates = [entry['heartRate'] for entry in data.values()]
ecg_values = [entry['ecg'] for entry in data.values()]

output_path = os.path.join(BASE_DIR, "..", "ml", "data", "heart_ecg_data.txt")
with open(output_path, "w") as f:
    for hr, ecg in zip(heart_rates, ecg_values):
        f.write(f"{hr},{ecg}\n")

print("✅ Fetched & saved HR+ECG data.")