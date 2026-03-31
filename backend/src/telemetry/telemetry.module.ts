import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TelemetryService } from './telemetry.service';
import { TelemetryController } from './telemetry.controller';
import { SensorData } from './sensor-data.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([SensorData]) // ✅ IMPORTANT
  ],
  providers: [TelemetryService],
  controllers: [TelemetryController],
})
export class TelemetryModule {}