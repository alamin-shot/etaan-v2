import "server-only";

import { cacheTags } from "@/lib/cache/cache-tags";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  adminContentPageSchema,
  adminSizeGuideSchema,
} from "@/validations/api/admin/content-schemas";
import {
  guideCreateSchema,
  pageCreateSchema,
} from "@/validations/api/admin/own-content-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const common = {
  module: "contentTools",
  method: "POST",
  permission: "content.create",
  keyed: true,
} as const;

// New pages and size guides (BACKEND-ADMIN §26). Changing and deleting: §10 and §22.
export const STAFF_OWN_CONTENT_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...common,
    pattern: "/content/pages",
    body: pageCreateSchema,
    result: adminContentPageSchema,
  }),
  moduleWrite({
    ...common,
    pattern: "/content/size-guides",
    body: guideCreateSchema,
    result: adminSizeGuideSchema,
    tags: () => [cacheTags.sizeGuidePage()],
  }),
];
