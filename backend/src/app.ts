import 'express-async-errors';
import express from 'express';
import pinoHttp from 'pino-http';
import { env } from './config/env.js';
import { apiRouter } from './routes/index.js';
import { errorHandlerMiddleware } from './shared/infrastructure/http/middlewares/error-handler.js';
import { notFoundMiddleware } from './shared/infrastructure/http/middlewares/not-found.js';
import { requestIdMiddleware } from './shared/infrastructure/http/middlewares/request-id.js';
import { securityMiddlewares } from './shared/infrastructure/http/middlewares/security.js';
import { logger } from './shared/infrastructure/logging/logger.js';

export const app = express();

app.disable('x-powered-by');
app.use(requestIdMiddleware);
app.use(pinoHttp({ logger }));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false }));
app.use(securityMiddlewares);
app.use(env.API_PREFIX, apiRouter);
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);
