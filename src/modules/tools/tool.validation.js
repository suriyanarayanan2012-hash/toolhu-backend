import { z } from 'zod';
export const listToolsQuery = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  category: z
    .string()
    .regex(/^[a-f\d]{24}$/i, 'Invalid category identifier.')
    .optional(),
});
