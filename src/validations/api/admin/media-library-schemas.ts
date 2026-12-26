import { z } from "zod";

import { MEDIA_USES } from "@/constants/admin/media";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import { mediaIdSchema } from "@/validations/api/admin/media-schemas";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";

export const mediaQuerySchema = z.object({
  q: emptyIsUnset(z.string().trim().max(60)),
  used: emptyIsUnset(z.enum(["yes", "no"])),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

// GET /admin/media (BACKEND-ADMIN §18): newest first.
export const mediaListSchema = listOf(
  z.object({
    id: mediaIdSchema,
    url: z.string().min(1),
    width: z.int().positive(),
    height: z.int().positive(),
    /** Of its first use. */
    alt: z.string(),
    uploadedAt: isoDateTimeSchema,
    uses: z.array(
      z.object({ type: z.enum(MEDIA_USES), id: z.string(), label: z.string() }),
    ),
  }),
);
