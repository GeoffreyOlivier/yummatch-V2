import { Router } from 'express';
import { HealthcheckController } from '../controllers/HealthcheckController.js';

const controller = new HealthcheckController();
export const healthcheckRoutes = Router();

healthcheckRoutes.get('/', controller.get.bind(controller));
