import { Router } from 'express';
import { AuthController } from '../controllers/AuthController.js';
import { authenticate } from '../middlewares/authenticate.js';

const controller = new AuthController();
export const authRoutes = Router();

// Public health endpoint for auth module
authRoutes.get('/status', (_req, res) => {
  res.json({ success: true, data: { module: 'auth', status: 'ready' } });
});

// Private endpoint
authRoutes.get('/me', authenticate, controller.getCurrentUser.bind(controller));
