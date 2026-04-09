import { Router } from 'express';
import { authenticate } from '../../../auth/presentation/middlewares/authenticate.js';
import { SearchController } from '../controllers/SearchController.js';

const controller = new SearchController();
export const searchRoutes = Router();

searchRoutes.get('/', authenticate, controller.search.bind(controller));
