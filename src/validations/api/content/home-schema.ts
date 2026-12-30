import { z } from "zod";

import { PRODUCT_SORTS } from "@/constants/catalog/product-sorts";
import { imageSchema, pathSchema } from "@/validations/api/common-schemas";
import { bannerVideoSchema } from "@/validations/api/content/banner-video-schema";

// Which products a rail shows; the page loads them with the listing service.
const railQuerySchema = z.object({
  category: z.string().optional(),
  // Products staff chose, in their order (BACKEND-ADMIN §17); category and sort don't count then.
  collection: z.string().optional(),
  sort: z.enum(PRODUCT_SORTS),
  pageSize: z.int().min(1).max(24),
});

const bannerFields = {
  desktopImage: imageSchema,
  mobileImage: imageSchema,
  href: pathSchema,
  // Only a video that is ready; missing until the backend has them (D-344).
  video: bannerVideoSchema.nullish(),
};

/** What the big banner has besides its pictures, video and link. */
export const heroText = { title: z.string(), ctaLabel: z.string() };

/** The section types without a banner. */
export const plainSections = [
  z.object({
    type: z.literal("tileGrid"),
    title: z.string(),
    tiles: z.array(
      z.object({ title: z.string(), href: pathSchema, image: imageSchema }),
    ),
  }),
  z.object({
    type: z.literal("tabbedRail"),
    title: z.string(),
    tabs: z
      .array(z.object({ label: z.string(), query: railQuerySchema }))
      .min(1),
  }),
  z.object({
    type: z.literal("productRail"),
    title: z.string(),
    query: railQuerySchema,
    viewAllHref: pathSchema,
  }),
] as const;

// Fixed home/landing section types (D-139), keyed by `type`.
export const homeSectionSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("heroBanner"), ...bannerFields, ...heroText }),
  z.object({ type: z.literal("promoBanner"), ...bannerFields }),
  ...plainSections,
]);

// GET /content/home
export const homeContentSchema = z.object({
  sections: z.array(homeSectionSchema),
});
