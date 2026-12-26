import { z } from "zod";

import { AUDIENCES } from "@/constants/catalog/audiences";
import {
  imageSchema,
  linkSchema,
  pathSchema,
} from "@/validations/api/common-schemas";

const navColumnSchema = z.object({
  title: z.string(),
  links: z.array(linkSchema),
});

const navTileSchema = z.object({
  title: z.string(),
  href: pathSchema,
  image: imageSchema,
});

const navAudienceSchema = z.object({
  id: z.enum(AUDIENCES),
  label: z.string(),
  href: pathSchema,
  groups: z.array(linkSchema),
  columns: z.array(navColumnSchema),
  saleLinks: z.array(linkSchema),
  collectionTiles: z.array(navTileSchema),
});

// GET /content/navigation (D-139).
export const navigationSchema = z.object({
  audiences: z.array(navAudienceSchema),
  announcement: z.object({
    messages: z.array(z.string()),
    href: pathSchema.optional(),
  }),
  /** The two link columns of the footer, once staff changed them (BACKEND-ADMIN §25). */
  footer: z.array(navColumnSchema).max(2).optional(),
});
