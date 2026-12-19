import "server-only";

import type { NextRequest } from "next/server";

import { staffHeaders } from "@/lib/admin/staff-headers";
import { staffCatalogWrite } from "@/lib/api-handlers/admin/staff-catalog-write";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { stockTags } from "@/lib/cache/catalog-tags";
import { refreshTags } from "@/lib/cache/refresh-tags";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { PRODUCT_BODY_BYTES } from "@/constants/admin/products";
import { productIdSchema } from "@/validations/api/admin/product-editor-schemas";
import {
  stockResultSchema,
  stockUpdateSchema,
} from "@/validations/api/admin/product-stock-schemas";

// PATCH /admin/api/products/{id}/stock { changes: [{ colour, size, from, to }] }: inventory.edit
// (L2, D-267). 409 STOCK_CHANGED when an order moved a number first. Stock tags expire at once.
export async function staffProductStock(request: NextRequest, id: string) {
  const requestId = requestIdOf(request.headers);
  const auth = await staffCatalogWrite(request, requestId, "inventory.edit");
  if (!auth.ok) return auth.response;
  if (!productIdSchema.safeParse(id).success)
    return jsonErrorOf(
      404,
      "NOT_FOUND",
      "This product does not exist.",
      requestId,
    );
  const parsed = stockUpdateSchema.safeParse(
    await readJsonBody(request, PRODUCT_BODY_BYTES),
  );
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const result = await callDataSource(
    {
      method: "PATCH",
      path: `/admin/products/${id}/stock`,
      body: parsed.data,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    stockResultSchema,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  refreshTags(stockTags(id));
  return jsonData(result.data, undefined, requestId);
}
