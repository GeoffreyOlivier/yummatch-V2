import type { HealthStatus } from '../../domain/entities/HealthStatus.js';

export class GetHealthcheckUseCase {
  execute(): HealthStatus {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}
