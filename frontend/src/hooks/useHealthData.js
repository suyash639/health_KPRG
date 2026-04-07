import { useState, useEffect } from "react";
import { onValue, query, limitToLast } from "firebase/database";
import { predictionsRef } from "../services/firebase";

/**
 * Derive a simulated temperature from heart rate.
 * Normal HR (60-100) maps to ~36.2–37.0°C.
 */
function deriveTemperature(heartRate) {
    if (!heartRate) return 0;
    const base = 36.1;
    const offset = Math.min(((heartRate - 60) / 100) * 1.5, 2.5);
    return parseFloat((base + Math.abs(offset) + Math.random() * 0.3).toFixed(1));
}

/**
 * Derive a simulated SpO2 from ECG value.
 * Typical healthy range: 95–99%.
 */
function deriveSpO2(ecg) {
    if (!ecg) return 0;
    const base = 97;
    const jitter = (Math.random() - 0.5) * 4;
    return Math.min(100, Math.max(90, Math.round(base + jitter)));
}

export default function useHealthData() {
    const [latestReading, setLatestReading] = useState(null);
    const [history, setHistory] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log("🔄 Connecting to Firebase Realtime Database at path: /predictions");
        const recentQuery = query(predictionsRef, limitToLast(30));

        // Listen continuously, with an error handler
        const unsubscribe = onValue(
            recentQuery,
            (snapshot) => {
                const data = snapshot.val();
                console.log("📥 Received data snapshot from Firebase:", data);

                if (!data) {
                    console.warn("⚠️ No data found at /predictions (Database might be empty)");
                    setIsLoading(false);
                    return;
                }

                const entries = Object.entries(data)
                    .map(([key, val]) => ({
                        id: key,
                        heartRate: val.heartRate || 0,
                        ecg: val.ecg || 0,
                        status: val.status || "Normal",
                        timestamp: val.timestamp || new Date().toISOString(),
                        temperature: deriveTemperature(val.heartRate),
                        spo2: deriveSpO2(val.ecg),
                    }))
                    .sort(
                        (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
                    );

                setHistory(entries);
                setLatestReading(entries[entries.length - 1]);
                setIsLoading(false);
                setError(null);
            },
            (err) => {
                console.error("❌ Firebase read error:", err.message);
                // Common errors: "Permission denied" (rules issue), or "Database deactivated"
                setError(err.message);
                setIsLoading(false);
            }
        );

        return () => {
            console.log("🔌 Disconnecting Firebase listener");
            unsubscribe();
        };
    }, []);

    return { latestReading, history, isLoading, error };
}
