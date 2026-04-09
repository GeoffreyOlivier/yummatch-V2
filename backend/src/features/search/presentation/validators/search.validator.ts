import { z } from 'zod';

export const searchQuerySchema = z.object({
  q: z.string().trim().min(2).max(120),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(10),
});
