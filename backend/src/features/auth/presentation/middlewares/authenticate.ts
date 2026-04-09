import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../../../shared/domain/errors/AppError.js';
import { JwtTokenVerifier } from '../../infrastructure/supabase/JwtTokenVerifier.js';

const verifier = new JwtTokenVerifier();

export const authenticate = async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
  const authorizationHeader = req.headers.authorization;
  if (!authorizationHeader?.startsWith('Bearer ')) {
    next(new AppError('Missing Bearer token', StatusCodes.UNAUTHORIZED));
    return;
  }

  const token = authorizationHeader.replace('Bearer ', '').trim();
  req.user = await verifier.verify(token);
  next();
};
