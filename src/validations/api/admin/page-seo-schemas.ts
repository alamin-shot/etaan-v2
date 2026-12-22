import { z } from "zod";

import {
  PAGE_SEO_LIMITS as MAX,
  SEO_PAGE_IDS,
  SEO_PAGE_TYPES,
} from "@/constants/seo/page-seo";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";

// Page SEO (L4, D-278): home + content pages + size guide; empty text = the page's own text.
export const seoPageIdSchema = z.enum(SEO_PAGE_IDS);
export const seoPageTypeSchema = z.enum(SEO_PAGE_TYPES);

export const pageSeoTextSchema = z.object({
  title: z.string().trim().max(MAX.title),
  description: z.string().trim().max(MAX.description),
});

// PUT /admin/seo/pages/{type}/{id}
export const pageSeoUpdateSchema = pageSeoTextSchema.extend({
  version: z.int().positive(),
});

export const adminPageSeoSchema = pageSeoTextSchema.extend({
  type: seoPageTypeSchema,
  id: seoPageIdSchema,
  version: z.int().positive(),
  updatedAt: isoDateTimeSchema.nullable(),
});

// GET /admin/seo/pages
export const adminPageSeoListSchema = z.object({
  items: z.array(adminPageSeoSchema),
});

// GET /content/page-seo (public, cached): only the pages that have their own text.
export const publicPageSeoSchema = z.object({
  pages: z.partialRecord(seoPageIdSchema, pageSeoTextSchema),
});
