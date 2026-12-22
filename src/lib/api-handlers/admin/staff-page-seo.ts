import "server-only";

import type { NextRequest } from "next/server";

import { staffHeaders } from "@/lib/admin/staff-headers";
import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
import { staffCatalogWrite } from "@/lib/api-handlers/admin/staff-catalog-write";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { cacheTags } from "@/lib/cache/cache-tags";
import { refreshTags } from "@/lib/cache/refresh-tags";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  adminPageSeoListSchema,
  adminPageSeoSchema,
  pageSeoUpdateSchema,
  seoPageIdSchema,
  seoPageTypeSchema,
} from "@/validations/api/admin/page-seo-schemas";

const PATH = "/admin/seo/pages";

// GET /admin/api/seo/pages (seo.view, L4, D-278).
export async function staffPageSeoList(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const auth = await assertStaff(request, requestId, "seo.view");
  if (!auth.ok) return auth.response;
  const headers = staffHeaders(request, requestId, auth.accessToken);
  const r = await callDataSource(
    { method: "GET", path: PATH, headers },
    adminPageSeoListSchema,
  );
  return r.ok
    ? jsonData(r.data, undefined, requestId)
    : jsonError(r.error, requestId);
}

// GET or PUT /admin/api/seo/pages/{type}/{id}. A save refreshes the shop's page SEO in the
// background (content tag, D-265): the new text shows from the next visit on.
export async function staffPageSeo(
  request: NextRequest,
  type: string,
  id: string,
) {
  const requestId = requestIdOf(request.headers);
  const write = request.method === "PUT";
  const auth = write
    ? await staffCatalogWrite(request, requestId, "seo.edit")
    : await assertStaff(request, requestId, "seo.view");
  if (!auth.ok) return auth.response;
  if (
    !seoPageTypeSchema.safeParse(type).success ||
    !seoPageIdSchema.safeParse(id).success
  ) {
    return jsonErrorOf(
      404,
      "NOT_FOUND",
      "This page does not exist.",
      requestId,
    );
  }
  let body: unknown;
  if (write) {
    const parsed = pageSeoUpdateSchema.safeParse(
      await readJsonBody(request, 4_096),
    );
    if (!parsed.success) return validationFailed(parsed.error, requestId);
    body = parsed.data;
  }
  const r = await callDataSource(
    {
      method: write ? "PUT" : "GET",
      path: `${PATH}/${type}/${id}`,
      body,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    adminPageSeoSchema,
  );
  if (!r.ok) return jsonError(r.error, requestId);
  if (write) refreshTags([cacheTags.pageSeo()]);
  return jsonData(r.data, undefined, requestId);
}
