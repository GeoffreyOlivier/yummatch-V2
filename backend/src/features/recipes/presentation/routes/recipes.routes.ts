import { Router } from 'express';
import { authenticate } from '../../../auth/presentation/middlewares/authenticate.js';
import { RecipesController } from '../controllers/RecipesController.js';

const controller = new RecipesController();
export const recipesRoutes = Router();

recipesRoutes.get('/:recipeId', authenticate, controller.getById.bind(controller));
