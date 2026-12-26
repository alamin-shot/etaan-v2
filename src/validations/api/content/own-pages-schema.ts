import { z } from "zod";

// GET /content/pages (BACKEND-ADMIN §26): the pages staff added and that show in the shop.
export const ownPagesSchema = z.object({
  items: z.array(z.object({ slug: z.string(), title: z.string() })),
});
