import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

export interface Vehicle {
  id: string;
  plate: string;
  brand: string;
  model: string;
  year: number;
}

export interface SensorData {
  timestamp: string;
  vehicle_id: string;
  gps_latitude: number;
  gps_longitude: number;
  speed_kmh: number;
  fuel_level: number;
  coolant_temp: number;
  battery_voltage: number;
}

export const getVehicles = () =>
  api.get<Vehicle[]>('/vehicles').then(r => r.data);

export const getSensorData = (vehicleId: string) =>
  api.get<SensorData[]>(`/telemetry/${vehicleId}`).then(r => r.data);