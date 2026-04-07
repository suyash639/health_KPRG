import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import "./Graph.css";

function formatTime(timestamp) {
    if (!timestamp) return "";
    const d = new Date(timestamp);
    return d.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
    });
}

const CustomTooltip = ({ active, payload, label, unit, title }) => {
    if (!active || !payload || !payload.length) return null;
    return (
        <div className="graph-tooltip">
            <p className="graph-tooltip__label">{label}</p>
            <p className="graph-tooltip__value">
                {title}: <strong>{payload[0].value}</strong> {unit}
            </p>
        </div>
    );
};

export default function Graph({ data, dataKey, title, color, unit }) {
    const gradientId = `gradient-${dataKey}`;

    const chartData = data.map((d) => ({
        ...d,
        time: formatTime(d.timestamp),
    }));

    return (
        <div className="graph-card">
            <div className="graph-card__header">
                <h3 className="graph-card__title">{title}</h3>
                <span className="graph-card__badge" style={{ color: color }}>
                    Live
                    <span className="graph-card__live-dot" style={{ background: color }} />
                </span>
            </div>
            <div className="graph-card__body">
                <ResponsiveContainer width="100%" height={240}>
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                        <defs>
                            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={color} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                        <XAxis
                            dataKey="time"
                            tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }}
                            tickLine={false}
                            axisLine={{ stroke: "rgba(255,255,255,0.06)" }}
                            interval="preserveStartEnd"
                        />
                        <YAxis
                            tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }}
                            tickLine={false}
                            axisLine={{ stroke: "rgba(255,255,255,0.06)" }}
                        />
                        <Tooltip content={<CustomTooltip unit={unit} title={title} />} />
                        <Area
                            type="monotone"
                            dataKey={dataKey}
                            stroke={color}
                            strokeWidth={2.5}
                            fill={`url(#${gradientId})`}
                            dot={false}
                            activeDot={{ r: 5, fill: color, strokeWidth: 0 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
