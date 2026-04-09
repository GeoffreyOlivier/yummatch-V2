import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { fail } from '../response/api-response.js';

export const notFoundMiddleware = (req: Request, res: Response, _next: NextFunction): void => {
  res.status(StatusCodes.NOT_FOUND).json(fail('NOT_FOUND', `Route ${req.path} not found`));
};
