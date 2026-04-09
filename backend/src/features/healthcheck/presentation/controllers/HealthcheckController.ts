import type { Request, Response } from 'express';
import { ok } from '../../../../shared/infrastructure/http/response/api-response.js';
import { GetHealthcheckUseCase } from '../../application/use-cases/GetHealthcheckUseCase.js';

const getHealthcheckUseCase = new GetHealthcheckUseCase();

export class HealthcheckController {
  get(_req: Request, res: Response): void {
    const result = getHealthcheckUseCase.execute();
    res.json(ok(result));
  }
}
