import firebase_admin
from firebase_admin import credentials, db
from datetime import datetime
import random
import time
import os

# Resolve paths relative to this script's location
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

cred = credentials.Certificate(os.path.join(BASE_DIR, "..", "..", "config", "firebase_key.json"))
firebase_admin.initialize_app(cred, {
    'databaseURL': 'https://swasthya-tracker-default-rtdb.asia-southeast1.firebasedatabase.app/'
})

def push_fake_gps():
    lat = 28.6139 + random.uniform(-0.001, 0.001)
    lng = 77.2090 + random.uniform(-0.001, 0.001)
    timestamp = datetime.now().isoformat()

    gps_ref = db.reference("gpsData")
    gps_ref.push({
        "lat": lat,
        "lng": lng,
        "timestamp": timestamp
    })

    print(f"📍 Sent fake GPS: {lat}, {lng} at {timestamp}")

while True:
    push_fake_gps()
    time.sleep(10)  # Every 10 seconds