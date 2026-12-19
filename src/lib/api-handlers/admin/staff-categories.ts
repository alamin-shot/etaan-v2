import "server-only";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { staffCategoryCall } from "@/lib/api-handlers/admin/staff-category-call";
import { jsonData, jsonNoContent } from "@/lib/api-proxy/json-response";
import { categoryTags } from "@/lib/cache/catalog-tags";
import { refreshTags } from "@/lib/cache/refresh-tags";
import {
  adminCategoryDetailSchema,
  adminCategoryListSchema,
  categoryCreateSchema,
  categoryMoveSchema,
  categoryUpdateSchema,
} from "@/validations/api/admin/category-schemas";

// Staff category handlers (L3, D-268). Every write refreshes the category's shop caches: its
// page and "does it exist" at once, menus and lists in the background (D-265).
export async function staffCategories(request: NextRequest) {
  const r = await staffCategoryCall(
    request,
    { method: "GET", permission: "categories.view" },
    adminCategoryListSchema,
  );
  return r.ok ? jsonData(r.data, undefined, r.requestId) : r.response;
}

export async function staffCategoryCreate(request: NextRequest) {
  const r = await staffCategoryCall(
    request,
    {
      method: "POST",
      permission: "categories.create",
      body: categoryCreateSchema,
    },
    adminCategoryDetailSchema,
  );
  if (!r.ok) return r.response;
  refreshTags(categoryTags(r.data.id));
  return jsonData(r.data, undefined, r.requestId);
}

export async function staffCategory(request: NextRequest, path: string) {
  const r = await staffCategoryCall(
    request,
    { method: "GET", permission: "categories.view", path },
    adminCategoryDetailSchema,
  );
  return r.ok ? jsonData(r.data, undefined, r.requestId) : r.response;
}

// A slug change moves the path: both the old and the new path refresh.
export async function staffCategoryUpdate(request: NextRequest, path: string) {
  const r = await staffCategoryCall(
    request,
    {
      method: "PATCH",
      permission: "categories.edit",
      path,
      body: categoryUpdateSchema,
    },
    adminCategoryDetailSchema,
  );
  if (!r.ok) return r.response;
  refreshTags([...categoryTags(path), ...categoryTags(r.data.id)]);
  return jsonData(r.data, undefined, r.requestId);
}

export async function staffCategoryDelete(request: NextRequest, path: string) {
  const r = await staffCategoryCall(
    request,
    { method: "DELETE", permission: "categories.delete", path },
    z.undefined(),
  );
  if (!r.ok) return r.response;
  refreshTags(categoryTags(path));
  return jsonNoContent(r.requestId);
}

export async function staffCategoryMove(request: NextRequest) {
  const r = await staffCategoryCall(
    request,
    {
      method: "POST",
      permission: "categories.edit",
      suffix: "/move",
      body: categoryMoveSchema,
    },
    z.undefined(),
  );
  if (!r.ok) return r.response;
  const moved = categoryMoveSchema.safeParse(r.input);
  if (moved.success) refreshTags(categoryTags(moved.data.id));
  return jsonNoContent(r.requestId);
}
