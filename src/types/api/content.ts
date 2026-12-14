import type { z } from "zod";

import type { AUDIENCES } from "@/constants/catalog/audiences";
import type { pathSchema } from "@/validations/api/common-schemas";
import type { contentPageSchema } from "@/validations/api/content/content-page-schema";
import type {
  homeContentSchema,
  homeSectionSchema,
} from "@/validations/api/content/home-schema";
import type { navigationSchema } from "@/validations/api/content/navigation-schema";

export type AudienceId = (typeof AUDIENCES)[number];

// Paths are locale-less ("/c/men/shirts"); the UI adds "/en" or "/bn".
export type NavPath = z.infer<typeof pathSchema>;

// GET /content/navigation (D-139).
export type Navigation = z.infer<typeof navigationSchema>;
export type NavAudience = Navigation["audiences"][number];
export type NavColumn = NavAudience["columns"][number];
export type NavLink = NavColumn["links"][number];
export type NavTile = NavAudience["collectionTiles"][number];
export type Announcement = Navigation["announcement"];

// GET /content/home and audience landings (D-135, D-139).
export type HomeSection = z.infer<typeof homeSectionSchema>;
export type HomeContent = z.infer<typeof homeContentSchema>;

// GET /content/pages/{slug}
export type ContentPage = z.infer<typeof contentPageSchema>;
export type ContentBlock = ContentPage["blocks"][number];
export type ContentFaq = NonNullable<ContentPage["faq"]>[number];
