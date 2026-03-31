import { Get } from '@nestjs/common/decorators/http/request-mapping.decorator';
import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('sensor_data')
export class SensorData {
  @PrimaryColumn({ type: 'timestamptz' })
  time!: Date;

  @PrimaryColumn('uuid')
  vehicle_id!: string;

  @Column('float', { nullable: true })
  latitude!: number;

  @Column('float', { nullable: true })
  longitude!: number;

  @Column('float', { nullable: true })
  speed!: number;

  @Column('float', { nullable: true })
  fuel_level!: number;

  @Column('float', { nullable: true })
  engine_temp!: number;

  @Column('float', { nullable: true })
  battery_level!: number;
  @Get('locations')
  async getVehicleLocations() {
  return [
    {
      id: '1',
      brand: 'Renault',
      model: 'Trafic',
      lat: 36.8,
      lng: 10.1,
    }
  ];
}
}