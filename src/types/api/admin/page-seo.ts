import type { z } from "zod";

import type {
  adminPageSeoListSchema,
  adminPageSeoSchema,
  pageSeoTextSchema,
  pageSeoUpdateSchema,
  publicPageSeoSchema,
  seoPageIdSchema,
  seoPageTypeSchema,
} from "@/validations/api/admin/page-seo-schemas";

export type SeoPageId = z.infer<typeof seoPageIdSchema>;
export type SeoPageType = z.infer<typeof seoPageTypeSchema>;
export type PageSeoText = z.infer<typeof pageSeoTextSchema>;
export type PageSeoUpdate = z.infer<typeof pageSeoUpdateSchema>;
export type AdminPageSeo = z.infer<typeof adminPageSeoSchema>;
export type AdminPageSeoList = z.infer<typeof adminPageSeoListSchema>;
export type PublicPageSeo = z.infer<typeof publicPageSeoSchema>;
// What a shop page shows when nothing of its own is saved.
export type PageSeoDefaults = PageSeoText & { path: string };
