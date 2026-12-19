import "server-only";

import type { NextRequest } from "next/server";

import { staffHeaders } from "@/lib/admin/staff-headers";
import { refreshEditedProduct } from "@/lib/api-handlers/admin/product-refresh";
import { staffCatalogWrite } from "@/lib/api-handlers/admin/staff-catalog-write";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { PRODUCT_BODY_BYTES } from "@/constants/admin/products";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  adminProductDetailSchema,
  productEditableSchema,
  productIdSchema,
} from "@/validations/api/admin/product-editor-schemas";

// POST /admin/api/products: products.create → the new product. Published at once → its page and
// "does it exist" caches refresh at once, menus and lists in the background (D-219, D-265).
export async function staffProductCreate(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const auth = await staffCatalogWrite(request, requestId, "products.create");
  if (!auth.ok) return auth.response;
  const parsed = productEditableSchema.safeParse(
    await readJsonBody(request, PRODUCT_BODY_BYTES),
  );
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const result = await callDataSource(
    {
      method: "POST",
      path: "/admin/products",
      body: parsed.data,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    adminProductDetailSchema,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  refreshEditedProduct(result.data, false);
  return jsonData(result.data, undefined, requestId);
}

// POST /admin/api/products/{id}/duplicate: products.create → the copy (a draft, D-262).
export async function staffProductDuplicate(request: NextRequest, id: string) {
  const requestId = requestIdOf(request.headers);
  const auth = await staffCatalogWrite(request, requestId, "products.create");
  if (!auth.ok) return auth.response;
  if (!productIdSchema.safeParse(id).success) {
    return jsonErrorOf(
      404,
      "NOT_FOUND",
      "This product does not exist.",
      requestId,
    );
  }
  const result = await callDataSource(
    {
      method: "POST",
      path: `/admin/products/${id}/duplicate`,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    adminProductDetailSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
