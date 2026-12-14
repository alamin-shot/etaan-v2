import { z } from "zod";

// POST /api/revalidate body (D-153). Tags use the Part 7 §9 names. `immediate` = no stale copy
// is ever served again ({ expire: 0 }); price, stock and existence tags are always immediate
// (lib/cache/is-immediate-tag.ts).
export const revalidateRequestSchema = z.object({
  tags: z
    .array(z.string().regex(/^[a-z0-9][a-z0-9:/_-]{0,255}$/))
    .min(1)
    .max(64),
  immediate: z.boolean().default(false),
});
