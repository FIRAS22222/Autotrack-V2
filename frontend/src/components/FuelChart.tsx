import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import type { SensorData } from "../services/api";

export default function FuelChart({ data }: { data: SensorData[] }) {
  const chartData = [...data]
    .reverse()
    .slice(-20)
    .map((d) => ({
      time: new Date(d.timestamp).toLocaleTimeString(),
      fuel: Number(d.fuel_level),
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
        Carburant (%)
      </h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10 }}
            interval="preserveStartEnd"
          />
          <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
          <Tooltip formatter={(v) => `${v}%`} />
          <ReferenceLine
            y={20}
            stroke="#ff8800"
            strokeDasharray="4 4"
            label={{ value: "Alerte", fontSize: 10 }}
          />
          <Area
            type="monotone"
            dataKey="fuel"
            stroke="#16a34a"
            fill="#bbf7d0"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
