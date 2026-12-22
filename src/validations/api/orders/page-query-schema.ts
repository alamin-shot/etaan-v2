import { z } from "zod";

// `?page=`: a whole number from 1; anything else is page 1 (§13.2).
export const pageQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10_000).catch(1),
});
