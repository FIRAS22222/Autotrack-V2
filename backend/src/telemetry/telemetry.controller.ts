import { Controller, Get, Param } from '@nestjs/common';
import { TelemetryService } from './telemetry.service';

@Controller('telemetry')
export class TelemetryController {
  constructor(private readonly service: TelemetryService) {}

  
  @Get('recent')
getRecent() {
  return this.service.getRecent(); // ✅ maintenant OK
}
}
