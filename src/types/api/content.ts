import type { z } from "zod";

import type { AUDIENCES } from "@/constants/catalog/audiences";
import type { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import type { pathSchema } from "@/validations/api/common-schemas";
import type {
  bannerVideoSchema,
  videoCutSchema,
} from "@/validations/api/content/banner-video-schema";
import type { contentPageSchema } from "@/validations/api/content/content-page-schema";
import type {
  homeContentSchema,
  homeSectionSchema,
} from "@/validations/api/content/home-schema";
import type { ownPagesSchema } from "@/validations/api/content/own-pages-schema";
import type { richTextSchema } from "@/validations/api/content/rich-text-schema";
import type { navigationSchema } from "@/validations/api/content/navigation-schema";

export type AudienceId = (typeof AUDIENCES)[number];
export type ContentPageSlug = (typeof CONTENT_PAGE_SLUGS)[number];

// Site paths ("/c/men/shirts"), used as links as they are (D-238).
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

export type BannerVideoCut = z.infer<typeof videoCutSchema>;
export type BannerVideoCuts = z.infer<typeof bannerVideoSchema>;

// GET /content/pages/{slug}
export type OwnPage = z.infer<typeof ownPagesSchema>["items"][number];
export type ContentPage = z.infer<typeof contentPageSchema>;
export type ContentBlock = ContentPage["blocks"][number];
export type RichText = z.infer<typeof richTextSchema>;
export type ContentFaq = NonNullable<ContentPage["faq"]>[number];
