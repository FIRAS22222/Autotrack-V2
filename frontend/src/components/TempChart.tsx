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

export default function TempChart({ data }: { data: SensorData[] }) {
  const chartData = [...data]
    .reverse()
    .slice(-20)
    .map((d) => ({
      time: new Date(d.timestamp).toLocaleTimeString(),
      temp: Number(d.coolant_temp),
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
        Température moteur (°C)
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
          <Tooltip formatter={(v) => (v ? `${v}°C` : "")} />
          <ReferenceLine
            y={95}
            stroke="#dc2626"
            strokeDasharray="4 4"
            label={{ value: "Critique", fontSize: 10 }}
          />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="#dc2626"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
