import { z } from "zod";

import { SEO_ROW_KINDS, SEO_TEXT_FILTERS } from "@/constants/seo/page-seo";

// The SEO list's URL: ?q=&kind=&text= (parseListParams drops bad values).
export const seoListQuerySchema = z.object({
  q: z.string().trim().max(100).default(""),
  kind: z.enum(SEO_ROW_KINDS).optional(),
  text: z.enum(SEO_TEXT_FILTERS).optional(),
});
