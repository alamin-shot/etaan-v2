import { z } from "zod";

import { PAGE_SEO_LIMITS as MAX } from "@/constants/seo/page-seo";
import type { PageSeoEditorErrors } from "@/types/forms/admin-page-seo";

// The page SEO form (L4, D-278), with the API's limits. Empty = the page's own text.
export const createPageSeoFormSchema = (t: PageSeoEditorErrors) =>
  z.object({
    seoTitle: z.string().trim().max(MAX.title, t.title),
    seoDescription: z.string().trim().max(MAX.description, t.description),
  });
