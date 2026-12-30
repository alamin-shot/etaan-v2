import { z } from "zod";

import { CONTENT_LIMITS as MAX } from "@/constants/admin/content";
import {
  sectionVideoSchema,
  sectionVideoWriteSchema,
} from "@/validations/api/admin/video-schemas";
import { imageSchema, pathSchema } from "@/validations/api/common-schemas";
import { heroText, plainSections } from "@/validations/api/content/home-schema";

const version = z.int().positive();
const own = z.object({ id: z.string().min(1).max(120), hidden: z.boolean() });

// A banner has pictures, a video, or both: a picture can be null next to a video (D-344).
const banner = {
  desktopImage: imageSchema.nullable(),
  mobileImage: imageSchema.nullable(),
  href: pathSchema,
};
const read = { ...banner, video: sectionVideoSchema.nullish() };
const write = { ...banner, video: sectionVideoWriteSchema.nullish() };

const type = { hero: z.literal("heroBanner"), promo: z.literal("promoBanner") };
const readSection = z.discriminatedUnion("type", [
  z.object({ type: type.hero, ...read, ...heroText }),
  z.object({ type: type.promo, ...read }),
  ...plainSections,
]);
const writeSection = z.discriminatedUnion("type", [
  z.object({ type: type.hero, ...write, ...heroText }),
  z.object({ type: type.promo, ...write }),
  ...plainSections,
]);

// The home page as staff see it: every section, hidden ones too, in order (BACKEND-ADMIN §10).
export const adminHomeSchema = z.object({
  version,
  sections: z.array(readSection.and(own)).max(MAX.sections),
});

export const adminHomeWriteSchema = z.object({
  version,
  sections: z.array(writeSection.and(own)).max(MAX.sections),
});
