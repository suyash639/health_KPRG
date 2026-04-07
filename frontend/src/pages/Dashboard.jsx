import { useState } from "react";
import useHealthData from "../hooks/useHealthData";
import HealthCard from "../components/HealthCard";
import AlertBox from "../components/AlertBox";
import Graph from "../components/Graph";
import "./Dashboard.css";

export default function Dashboard() {
    const { latestReading, history, isLoading, error } = useHealthData();
    const [alertDismissed, setAlertDismissed] = useState(false);

    // Reset dismiss when status changes back to normal then anomaly again
    const isAnomalyNow = latestReading?.status === "Anomaly";

    if (error) {
        return (
            <div className="dashboard">
                <div className="dashboard__empty" style={{ borderColor: 'rgba(239, 68, 68, 0.3)' }}>
                    <span className="dashboard__empty-icon">❌</span>
                    <h2 style={{ color: '#fca5a5' }}>Connection Error</h2>
                    <p>{error}</p>
                    <p style={{ marginTop: '12px', fontSize: '0.8rem' }}>Check console logs for more details.</p>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="dashboard">
                <div className="dashboard__loading">
                    <div className="dashboard__loading-spinner" />
                    <p>Connecting to health sensors…</p>
                </div>
            </div>
        );
    }

    if (!latestReading) {
        return (
            <div className="dashboard">
                <div className="dashboard__empty">
                    <span className="dashboard__empty-icon">📡</span>
                    <h2>No Data Available</h2>
                    <p>Waiting for sensor data from your IoT device. Make sure the ESP32 is running and connected to Firebase.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard">
            {/* Alert Banner */}
            <AlertBox
                visible={isAnomalyNow && !alertDismissed}
                heartRate={latestReading.heartRate}
                onDismiss={() => setAlertDismissed(true)}
            />

            {/* Health Metric Cards */}
            <section className="dashboard__cards">
                <HealthCard
                    title="Heart Rate"
                    value={latestReading.heartRate}
                    unit="BPM"
                    icon="❤️"
                    status={latestReading.status}
                />
                <HealthCard
                    title="Temperature"
                    value={latestReading.temperature}
                    unit="°C"
                    icon="🌡️"
                    status={latestReading.status}
                />
                <HealthCard
                    title="Oxygen Level"
                    value={latestReading.spo2}
                    unit="%"
                    icon="🫁"
                    status={latestReading.status}
                />
                <HealthCard
                    title="Status"
                    value={latestReading.status === "Anomaly" ? "ABNORMAL" : "NORMAL"}
                    unit=""
                    icon={latestReading.status === "Anomaly" ? "⚠️" : "✅"}
                    status={latestReading.status}
                />
            </section>

            {/* Live Graphs */}
            <section className="dashboard__graphs">
                <Graph
                    data={history}
                    dataKey="heartRate"
                    title="Heart Rate Trend"
                    color="#f43f5e"
                    unit="BPM"
                />
                <Graph
                    data={history}
                    dataKey="ecg"
                    title="ECG Signal"
                    color="#6366f1"
                    unit="mV"
                />
            </section>

            {/* Footer info  */}
            <div className="dashboard__footer">
                <p>
                    Last updated:{" "}
                    <strong>
                        {new Date(latestReading.timestamp).toLocaleString("en-IN", {
                            dateStyle: "medium",
                            timeStyle: "medium",
                        })}
                    </strong>
                </p>
                <p className="dashboard__footer-info">
                    📍 {history.length} readings captured • IoT Health Monitor v1.0
                </p>
            </div>
        </div>
    );
}
