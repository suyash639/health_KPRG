import subprocess
import threading
import sys
import os

# Resolve paths relative to this script's location
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Use the current Python interpreter from the venv
python_executable = sys.executable

def run_script(path):
    full_path = os.path.join(BASE_DIR, path)
    subprocess.call([python_executable, full_path])

scripts = [
    os.path.join("pipeline", "fetch_data_from_firebase.py"),
    os.path.join("ml", "train_model.py"),
    os.path.join("pipeline", "predict_and_write.py"),
    os.path.join("pipeline", "fake_gps_sender.py")
]

threads = []

for script in scripts:
    t = threading.Thread(target=run_script, args=(script,))
    t.start()
    threads.append(t)

for t in threads:
    t.join()