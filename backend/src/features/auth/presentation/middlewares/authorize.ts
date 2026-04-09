import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../../../shared/domain/errors/AppError.js';

export const authorize =
  (allowedRoles: string[]) => (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(new AppError('User not authenticated', StatusCodes.UNAUTHORIZED));
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      next(new AppError('Forbidden', StatusCodes.FORBIDDEN));
      return;
    }

    next();
  };
