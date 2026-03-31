import type { SensorData } from '../services/api';
import SpeedChart from './SpeedChart';
import FuelChart from './FuelChart';
import TempChart from './TempChart';

export default function ChartsPanel({ data }: { data: SensorData[] }) {
  return (
    <div style={{ marginTop: '24px' }}>
      <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>
        Graphiques temps réel
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '16px',
      }}>
        <SpeedChart data={data} />
        <FuelChart data={data} />
        <TempChart data={data} />
      </div>
    </div>
  );
}