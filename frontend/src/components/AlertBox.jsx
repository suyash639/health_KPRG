import { useEffect, useRef, useState } from "react";
import "./AlertBox.css";

export default function AlertBox({ visible, heartRate, onDismiss }) {
    const audioRef = useRef(null);
    const [hasPlayed, setHasPlayed] = useState(false);

    useEffect(() => {
        if (visible && !hasPlayed) {
            try {
                if (!audioRef.current) {
                    audioRef.current = new Audio("/alert.wav");
                    audioRef.current.volume = 0.6;
                }
                audioRef.current.currentTime = 0;
                audioRef.current.play().catch(() => { });
                setHasPlayed(true);
            } catch (e) {
                console.warn("Alert sound failed:", e);
            }
        }
        if (!visible) {
            setHasPlayed(false);
        }
    }, [visible, hasPlayed]);

    if (!visible) return null;

    return (
        <div className="alert-box" role="alert" aria-live="assertive">
            <div className="alert-box__content">
                <div className="alert-box__icon-wrapper">
                    <span className="alert-box__icon">🚨</span>
                </div>
                <div className="alert-box__text">
                    <strong className="alert-box__title">Health Alert — Anomaly Detected</strong>
                    <p className="alert-box__message">
                        Heart rate reading of <strong>{heartRate} BPM</strong> is outside normal range.
                        Immediate attention may be required.
                    </p>
                </div>
                <button className="alert-box__dismiss" onClick={onDismiss} aria-label="Dismiss alert">
                    ✕
                </button>
            </div>
            <div className="alert-box__progress" />
        </div>
    );
}
