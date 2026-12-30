import "server-only";

import { CONTENT_LIMITS } from "@/constants/admin/content";
import { cacheTags } from "@/lib/cache/cache-tags";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  adminAnnouncementSchema,
  adminContentPageSchema,
  adminSizeGuideSchema,
  contentPageWriteSchema,
} from "@/validations/api/admin/content-schemas";
import {
  adminHomeSchema,
  adminHomeWriteSchema,
} from "@/validations/api/admin/home-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const common = {
  module: "content",
  method: "PUT",
  permission: "content.edit",
} as const;

// Home page, announcement, page texts and size guides (BACKEND-ADMIN §10).
export const STAFF_CONTENT_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...common,
    pattern: "/content/home",
    body: adminHomeWriteSchema,
    result: adminHomeSchema,
    tags: () => [cacheTags.home()],
  }),
  moduleWrite({
    ...common,
    pattern: "/content/announcement",
    body: adminAnnouncementSchema,
    result: adminAnnouncementSchema,
    tags: () => [cacheTags.announcement(), cacheTags.nav()],
  }),
  moduleWrite({
    ...common,
    pattern: "/content/pages/:slug",
    body: contentPageWriteSchema,
    bodyBytes: CONTENT_LIMITS.bodyBytes,
    result: adminContentPageSchema,
    tags: ({ slug }) => [
      cacheTags.page(slug),
      cacheTags.nav(),
      cacheTags.sitemap(),
      cacheTags.llms(),
    ],
  }),
  moduleWrite({
    ...common,
    pattern: "/content/size-guides/:id",
    body: adminSizeGuideSchema,
    result: adminSizeGuideSchema,
    tags: ({ id }) => [cacheTags.sizeGuide(id), cacheTags.sizeGuidePage()],
  }),
];
