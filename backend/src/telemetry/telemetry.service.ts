import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SensorData } from './sensor-data.entity';

@Injectable()
export class TelemetryService {
  async getRecent() {
    return this.sensorRepo.query(`
      SELECT DISTINCT ON (vehicle_id)
        vehicle_id,
        gps_latitude AS lat,
        gps_longitude AS lng
      FROM sensor_data
      ORDER BY vehicle_id, timestamp DESC
    `);
  }

  constructor(
    @InjectRepository(SensorData)
    private sensorRepo: Repository<SensorData>,
  ) {}
}
