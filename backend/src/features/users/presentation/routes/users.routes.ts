import { Router } from 'express';
import { authenticate } from '../../../auth/presentation/middlewares/authenticate.js';
import { UsersController } from '../controllers/UsersController.js';

const controller = new UsersController();
export const usersRoutes = Router();

usersRoutes.get('/me', authenticate, controller.me.bind(controller));
