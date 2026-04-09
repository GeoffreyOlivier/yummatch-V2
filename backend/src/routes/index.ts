import { Router } from 'express';
import { authRoutes } from '../features/auth/presentation/routes/auth.routes.js';
import { healthcheckRoutes } from '../features/healthcheck/presentation/routes/healthcheck.routes.js';
import { recipesRoutes } from '../features/recipes/presentation/routes/recipes.routes.js';
import { searchRoutes } from '../features/search/presentation/routes/search.routes.js';
import { usersRoutes } from '../features/users/presentation/routes/users.routes.js';

export const apiRouter = Router();

apiRouter.use('/health', healthcheckRoutes);
apiRouter.use('/auth', authRoutes);
apiRouter.use('/recipes', recipesRoutes);
apiRouter.use('/search', searchRoutes);
apiRouter.use('/users', usersRoutes);
