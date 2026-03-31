import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import type { SensorData } from "../services/api";

interface Props {
  data: SensorData[];
}

export default function MapView({ data }: Props) {
  if (data.length === 0)
    return (
      <div
        style={{
          height: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f5f5f5",
          borderRadius: "8px",
        }}
      >
        Aucune donnée GPS disponible
      </div>
    );

  const latest = data[0];
  const center: [number, number] = [latest.gps_latitude, latest.gps_longitude];
  const path: [number, number][] = data
    .slice(0, 20)
    .map((d) => [d.gps_latitude, d.gps_longitude]);

  return (
    <MapContainer
      center={center}
      zoom={14}
      style={{ height: "400px", width: "100%", borderRadius: "8px" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap"
      />
      <Polyline positions={path} color="blue" weight={3} />
      <Marker position={center}>
        <Popup>
          Vitesse: {latest.speed_kmh} km/h
          <br />
          Carburant: {latest.fuel_level}%<br />
          Temp: {latest.coolant_temp}°C
        </Popup>
      </Marker>
    </MapContainer>
  );
}
