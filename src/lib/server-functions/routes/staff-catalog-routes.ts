import "server-only";

import {
  staffCategories,
  staffCategory,
  staffCategoryCreate,
  staffCategoryDelete,
  staffCategoryMove,
  staffCategoryUpdate,
} from "@/lib/api-handlers/admin/staff-categories";
import {
  staffConfirmUpload,
  staffUploadTarget,
} from "@/lib/api-handlers/admin/staff-media";
import { staffMediaUpload } from "@/lib/api-handlers/admin/staff-media-upload";
import type { ServerRoute } from "@/types/server-functions/server-call";

// Categories (L3; the path is joined, "men/shirts", and checked by the handler) and the three
// steps of a photo upload (L1).
export const STAFF_CATALOG_ROUTES: readonly ServerRoute[] = [
  { method: "GET", pattern: "/categories", handler: staffCategories },
  { method: "POST", pattern: "/categories", handler: staffCategoryCreate },
  { method: "POST", pattern: "/categories/move", handler: staffCategoryMove },
  {
    method: "GET",
    pattern: "/categories/*path",
    handler: (request, { path = "" }) => staffCategory(request, path),
  },
  {
    method: "PATCH",
    pattern: "/categories/*path",
    handler: (request, { path = "" }) => staffCategoryUpdate(request, path),
  },
  {
    method: "DELETE",
    pattern: "/categories/*path",
    handler: (request, { path = "" }) => staffCategoryDelete(request, path),
  },
  { method: "POST", pattern: "/media/upload-url", handler: staffUploadTarget },
  {
    method: "PUT",
    pattern: "/media/:id/upload",
    handler: (request, { id = "" }) => staffMediaUpload(request, id),
  },
  {
    method: "POST",
    pattern: "/media/:id/confirm",
    handler: (request, { id = "" }) => staffConfirmUpload(request, id),
  },
];
