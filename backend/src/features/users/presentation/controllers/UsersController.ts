import type { Request, Response } from 'express';
import { ok } from '../../../../shared/infrastructure/http/response/api-response.js';
import { GetUserProfileUseCase } from '../../application/use-cases/GetUserProfileUseCase.js';
import { toUserProfileResponseDto } from '../mappers/user.mapper.js';

const getUserProfileUseCase = new GetUserProfileUseCase();

export class UsersController {
  async me(req: Request, res: Response): Promise<void> {
    const user = await getUserProfileUseCase.execute(req.user!);
    res.json(ok(toUserProfileResponseDto(user)));
  }
}
