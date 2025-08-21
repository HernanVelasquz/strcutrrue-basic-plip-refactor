import { envs } from '@config/';
import { Controller, Get } from '@nestjs/common';
import {
  HealthCheck,
  HealthCheckService,
  HttpHealthIndicator,
} from '@nestjs/terminus';

@Controller('health')
export class HealthController {
  constructor(
    private readonly healthService: HealthCheckService,
    private readonly http: HttpHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  checkStatus() {
    return this.healthService.check([
      () =>
        this.http.pingCheck(
          'basic-servoces-plip',
          `http://localhost:${envs.port}/health/api`,
        ),
    ]);
  }

  @Get('api')
  apiWorkStatus() {
    return { status: 'ok', message: 'API is working' };
  }
}
