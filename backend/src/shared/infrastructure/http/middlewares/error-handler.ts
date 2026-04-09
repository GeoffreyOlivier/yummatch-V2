import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../../domain/errors/AppError.js';
import { logger } from '../../logging/logger.js';
import { fail } from '../response/api-response.js';

export const errorHandlerMiddleware = (
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const requestId = req.headers['x-request-id'];

  if (err instanceof AppError) {
    logger.warn({ err, requestId }, 'Operational error');
    res.status(err.statusCode).json(fail('APP_ERROR', err.message));
    return;
  }

  logger.error({ err, requestId }, 'Unhandled error');
  res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(fail('INTERNAL_ERROR', 'Unexpected error'));
};
