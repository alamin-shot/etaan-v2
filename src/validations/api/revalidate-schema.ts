import { z } from "zod";

// POST /api/revalidate body (D-153). Tags use the Part 7 §9 names. Price, stock and existence
// tags always expire at once (lib/cache/is-immediate-tag.ts); content tags refresh in the
// background. `immediate: true` is refused unless every tag is one of the at-once kinds (D-265).
export const revalidateRequestSchema = z.object({
  tags: z
    .array(z.string().regex(/^[a-z0-9][a-z0-9:/_-]{0,255}$/))
    .min(1)
    .max(64),
  immediate: z.boolean().default(false),
});
