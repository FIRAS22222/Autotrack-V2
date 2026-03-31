import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehiclesModule } from './vehicles/vehicles.module';
import { TelemetryModule } from './telemetry/telemetry.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['file.env', '.env'],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres' as const,
        host: configService.get<string>('DB_HOST', '127.0.0.1'),
        port: Number(configService.get<string>('DB_PORT', '5432')),
        username: configService.get<string>('DB_USER', 'autotrack'),
        password: configService.get<string>('DB_PASS', 'autotrack123'),
        database: configService.get<string>('DB_NAME', 'autotrack_db'),
        synchronize: true,
        logging: true,
        ssl: false,
        autoLoadEntities: true,
      }),
    }),
    VehiclesModule,
    TelemetryModule,
  ],
})
export class AppModule {}