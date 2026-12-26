import { z } from "zod";

// GET /catalog/collections (docs/BACKEND-ADMIN.md): the active ones, for /collections/<id>.
export const shopCollectionsSchema = z.object({
  items: z.array(z.object({ id: z.string().min(1), name: z.string().min(1) })),
});
