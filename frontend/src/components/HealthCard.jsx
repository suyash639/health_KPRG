import "./HealthCard.css";

export default function HealthCard({ title, value, unit, icon, status }) {
    const isAbnormal = status === "Anomaly";

    return (
        <div className={`health-card ${isAbnormal ? "health-card--danger" : ""}`}>
            <div className="health-card__header">
                <span className={`health-card__icon ${isAbnormal ? "health-card__icon--pulse" : ""}`}>
                    {icon}
                </span>
                <span className="health-card__title">{title}</span>
            </div>
            <div className="health-card__body">
                <span className="health-card__value">{value ?? "—"}</span>
                <span className="health-card__unit">{unit}</span>
            </div>
            <div className={`health-card__status ${isAbnormal ? "health-card__status--danger" : ""}`}>
                {isAbnormal ? "⚠ Abnormal" : "✓ Normal"}
            </div>
        </div>
    );
}
