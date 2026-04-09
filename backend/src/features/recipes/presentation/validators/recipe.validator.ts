import { z } from 'zod';

export const recipeIdParamsSchema = z.object({
  recipeId: z.string().trim().min(1).max(100),
});
