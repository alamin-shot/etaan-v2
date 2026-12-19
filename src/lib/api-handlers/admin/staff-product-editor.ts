import "server-only";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { staffHeaders } from "@/lib/admin/staff-headers";
import { refreshEditedProduct } from "@/lib/api-handlers/admin/product-refresh";
import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
import { staffCatalogWrite } from "@/lib/api-handlers/admin/staff-catalog-write";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
  jsonNoContent,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { PRODUCT_BODY_BYTES } from "@/constants/admin/products";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  adminProductDetailSchema,
  productIdSchema,
  productUpdateSchema,
} from "@/validations/api/admin/product-editor-schemas";

const notFound = (requestId: string) =>
  jsonErrorOf(404, "NOT_FOUND", "This product does not exist.", requestId);

// GET /api/admin/products/{id}: products.view.
export async function staffProduct(request: NextRequest, id: string) {
  const requestId = requestIdOf(request.headers);
  const auth = await assertStaff(request, requestId, "products.view");
  if (!auth.ok) return auth.response;
  if (!productIdSchema.safeParse(id).success) return notFound(requestId);
  const result = await callDataSource(
    {
      method: "GET",
      path: `/admin/products/${id}`,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    adminProductDetailSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}

// PATCH /api/admin/products/{id} { …fields, version }: products.edit. 409 VERSION_CONFLICT when
// someone saved first (D-257 Q7), 409 SLUG_TAKEN.
export async function staffProductUpdate(request: NextRequest, id: string) {
  const requestId = requestIdOf(request.headers);
  const auth = await staffCatalogWrite(request, requestId, "products.edit");
  if (!auth.ok) return auth.response;
  if (!productIdSchema.safeParse(id).success) return notFound(requestId);
  const parsed = productUpdateSchema.safeParse(
    await readJsonBody(request, PRODUCT_BODY_BYTES),
  );
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const result = await callDataSource(
    {
      method: "PATCH",
      path: `/admin/products/${id}`,
      body: parsed.data,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    adminProductDetailSchema,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  refreshEditedProduct(result.data, true);
  return jsonData(result.data, undefined, requestId);
}

// DELETE /api/admin/products/{id}: products.delete; only never-published drafts (409 otherwise).
export async function staffProductDelete(request: NextRequest, id: string) {
  const requestId = requestIdOf(request.headers);
  const auth = await staffCatalogWrite(request, requestId, "products.delete");
  if (!auth.ok) return auth.response;
  if (!productIdSchema.safeParse(id).success) return notFound(requestId);
  const result = await callDataSource(
    {
      method: "DELETE",
      path: `/admin/products/${id}`,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    z.undefined(),
  );
  return result.ok
    ? jsonNoContent(requestId)
    : jsonError(result.error, requestId);
}
