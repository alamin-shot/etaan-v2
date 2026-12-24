import type { z } from "zod";

import type { SEO_ROW_KINDS } from "@/constants/seo/page-seo";
import type { seoListQuerySchema } from "@/validations/admin/seo-list-query-schema";

export type SeoListQuery = z.infer<typeof seoListQuerySchema>;

export type SeoListRow = {
  id: string;
  kind: (typeof SEO_ROW_KINDS)[number];
  name: string;
  /** Address in the shop. */
  path: string;
  editHref: `/admin/${string}`;
  /** "" = automatic; undefined = the backend didn't say (categories, until it sends it). */
  title: string | undefined;
};
