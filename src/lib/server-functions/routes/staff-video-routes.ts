import "server-only";

import { z } from "zod";

import { staffVideoPart } from "@/lib/api-handlers/admin/staff-video-part";
import { moduleRead } from "@/lib/server-functions/routes/module-read";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  staffVideoSchema,
  videoStartSchema,
  videoTargetSchema,
} from "@/validations/api/admin/video-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const common = { module: "bannerVideo", permission: "content.edit" } as const;

// The videos of the home page banners (BACKEND-VIDEO §1).
export const STAFF_VIDEO_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...common,
    method: "POST",
    pattern: "/videos",
    keyed: true,
    body: videoStartSchema,
    result: videoTargetSchema,
  }),
  {
    method: "PUT",
    pattern: "/videos/:id/parts/:part",
    handler: (request, { id = "", part = "" }) =>
      staffVideoPart(request, id, part),
  },
  moduleWrite({
    ...common,
    method: "POST",
    pattern: "/videos/:id/complete",
    result: staffVideoSchema,
  }),
  moduleRead({
    ...common,
    pattern: "/videos/:id",
    query: z.object({}),
    result: staffVideoSchema,
  }),
];
