import { z } from "zod";

import { CONTENT_LIMITS as MAX } from "@/constants/admin/content";
import { choiceIdSchema } from "@/validations/api/admin/choice-list-schemas";

const title = z.string().trim().min(1).max(MAX.pageTitle);

export const pageSlugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

// GET /admin/content/pages (BACKEND-ADMIN §26): the seven fixed pages, then those staff added.
export const adminPageListSchema = z.object({
  items: z.array(
    z.object({
      slug: z.string(),
      title: z.string(),
      fixed: z.boolean(),
      hidden: z.boolean(),
    }),
  ),
});

// POST: starts hidden and without text.
export const pageCreateSchema = z.object({
  title,
  slug: pageSlugSchema.min(2).max(60),
});

// GET and POST /admin/content/size-guides; the copy gets the sizes of `sizeSet`, if one is named.
export const adminGuideListSchema = z.object({
  items: z.array(z.object({ id: z.string(), title: z.string() })),
});
export const guideCreateSchema = z.object({
  title,
  copyOf: pageSlugSchema,
  sizeSet: choiceIdSchema.nullable(),
});
