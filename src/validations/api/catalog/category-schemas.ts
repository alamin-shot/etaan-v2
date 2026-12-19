import { z } from "zod";

import { CATEGORY_KINDS } from "@/constants/catalog/product-flags";
import { linkSchema, pathSchema } from "@/validations/api/common-schemas";
import { facetsSchema } from "@/validations/api/catalog/facets-schema";
import { homeSectionSchema } from "@/validations/api/content/home-schema";

export const categorySummarySchema = z.object({
  id: z.string(),
  slug: z.string(),
  path: z.array(z.string()).min(1),
  name: z.string(),
  kind: z.enum(CATEGORY_KINDS),
  href: pathSchema,
  // Paths it had before a slug change (L3): the proxy answers 308 to `href`.
  formerPaths: z.array(z.string()).optional(),
});

// Fixed depth: audience → groups and collections → leaf categories (D-213).
const categoryBranchSchema = categorySummarySchema.extend({
  children: z.array(categorySummarySchema),
});

// GET /catalog/categories
export const categoryTreeSchema = z.array(
  categorySummarySchema.extend({ children: z.array(categoryBranchSchema) }),
);

// GET /catalog/categories/{path...}; `content` only on audience landings (D-135).
export const categoryPageSchema = z.object({
  category: categorySummarySchema.extend({
    description: z.string(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
  }),
  breadcrumbs: z.array(linkSchema),
  children: z.array(categorySummarySchema),
  facets: facetsSchema,
  content: z.object({ sections: z.array(homeSectionSchema) }).optional(),
});
