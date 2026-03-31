import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import type { SensorData } from "../services/api";

interface Props {
  data: SensorData[];
}

export default function SpeedChart({ data }: Props) {
  const chartData = [...data]
    .reverse()
    .slice(-20)
    .map((d) => ({
      time: new Date(d.timestamp).toLocaleTimeString(),
      speed: Number(d.speed_kmh),
    }));

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "8px",
        padding: "16px",
        border: "1px solid #eee",
      }}
    >
      <h3 style={{ fontSize: "14px", margin: "0 0 12px", color: "#333" }}>
        Vitesse (km/h)
      </h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10 }}
            interval="preserveStartEnd"
          />
          <YAxis domain={[0, 120]} tick={{ fontSize: 10 }} />
          <Tooltip
            formatter={(v) =>
              v !== undefined ? [`${v} km/h`, "Vitesse"] : null
            }
          />
          <ReferenceLine
            y={90}
            stroke="#ff4444"
            strokeDasharray="4 4"
            label={{ value: "Limite", fontSize: 10 }}
          />
          <Line
            type="monotone"
            dataKey="speed"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
