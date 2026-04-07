import numpy as np
from sklearn.ensemble import IsolationForest
import joblib
import os

# Resolve paths relative to this script's location
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

with open(os.path.join(BASE_DIR, "data", "heart_ecg_data.txt"), "r") as f:
    heart_rates = [int(line.strip().split(",")[0]) for line in f.readlines()]

X = np.array(heart_rates).reshape(-1, 1)

model = IsolationForest(contamination=0.1, random_state=42)
model.fit(X)

joblib.dump(model, os.path.join(BASE_DIR, "models", "heart_model.pkl"))
print("✅ Model trained & saved as heart_model.pkl.")