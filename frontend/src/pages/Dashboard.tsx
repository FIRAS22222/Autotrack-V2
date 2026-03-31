import { useEffect, useState } from "react";
import { getVehicles, getSensorData } from "../services/api";
import type { Vehicle, SensorData } from "../services/api";
import MapView from "../components/MapView";
import ChartsPanel from '../components/ChartsPanel.tsx';

export default function Dashboard() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [data, setData] = useState<SensorData[]>([]);

  useEffect(() => {
    getVehicles().then((v) => {
      setVehicles(v);
      if (v.length > 0) setSelected(v[0].id);
    });
  }, []);

  useEffect(() => {
    if (!selected) return;
    const fetch = () => getSensorData(selected).then(setData);
    fetch();
    const interval = setInterval(fetch, 3000);
    return () => clearInterval(interval);
  }, [selected]);

  const latest = data[0];

  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: "24px", marginBottom: "16px" }}>
        AutoTrack — Dashboard
      </h1>

      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        style={{ marginBottom: "16px", padding: "8px", fontSize: "14px" }}
      >
        {vehicles.map((v) => (
          <option key={v.id} value={v.id}>
            {v.brand} {v.model} — {v.plate}
          </option>
        ))}
      </select>

      {latest && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "12px",
            marginBottom: "16px",
          }}
        >
          <StatCard label="Vitesse" value={`${latest.speed_kmh} km/h`} />
          <StatCard label="Carburant" value={`${latest.fuel_level}%`} />
          <StatCard label="Température" value={`${latest.coolant_temp}°C`} />
          <StatCard label="Batterie" value={`${latest.battery_voltage}V`} />
        </div>
      )}

      <MapView data={data} />
      <ChartsPanel data={data} />
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        background: "#f5f5f5",
        borderRadius: "8px",
        padding: "16px",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: "12px", color: "#666", marginBottom: "4px" }}>
        {label}
      </div>
      <div style={{ fontSize: "24px", fontWeight: "bold" }}>{value}</div>
    </div>
  );
}
