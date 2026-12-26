import { z } from "zod";

import { CONTENT_LIMITS as MAX } from "@/constants/admin/content";
import { staffSizeGuideSchema } from "@/validations/api/catalog/size-guide-schemas";
import { pathSchema } from "@/validations/api/common-schemas";
import { contentPageSchema } from "@/validations/api/content/content-page-schema";
import { homeSectionSchema } from "@/validations/api/content/home-schema";

const version = z.int().positive();

// The home page as staff see it: every section, hidden ones too, in order (BACKEND-ADMIN §10).
export const adminHomeSchema = z.object({
  version,
  sections: z
    .array(
      homeSectionSchema.and(
        z.object({ id: z.string().min(1).max(120), hidden: z.boolean() }),
      ),
    )
    .max(MAX.sections),
});

export const adminAnnouncementSchema = z.object({
  version,
  messages: z
    .array(z.string().trim().min(1).max(MAX.message))
    .max(MAX.messages),
  href: pathSchema.nullable(),
});

export const adminContentPageSchema = contentPageSchema.extend({
  title: z.string().trim().min(1).max(MAX.pageTitle),
  description: z.string().trim().max(MAX.description),
  version,
  /** Pages staff added can be hidden (BACKEND-ADMIN §26); missing for the seven fixed ones. */
  hidden: z.boolean().optional(),
});

// The server sets the slug and the date.
export const contentPageWriteSchema = adminContentPageSchema.omit({
  slug: true,
  updatedAt: true,
});

/** The categories whose products show the guide; missing until the backend knows them. */
const categoryIds = z.array(z.string().min(1).max(120)).max(100).optional();

export const adminSizeGuideSchema = staffSizeGuideSchema.and(
  z.object({ version, categoryIds }),
);
