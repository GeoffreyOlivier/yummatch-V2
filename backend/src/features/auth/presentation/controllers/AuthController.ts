import type { Request, Response } from 'express';
import { ok } from '../../../../shared/infrastructure/http/response/api-response.js';
import { GetCurrentUserUseCase } from '../../application/use-cases/GetCurrentUserUseCase.js';
import { toCurrentUserResponseDto } from '../mappers/auth.mapper.js';

const getCurrentUserUseCase = new GetCurrentUserUseCase();

export class AuthController {
  getCurrentUser(req: Request, res: Response): void {
    const currentUser = getCurrentUserUseCase.execute(req.user!);
    res.json(ok(toCurrentUserResponseDto(currentUser)));
  }
}
