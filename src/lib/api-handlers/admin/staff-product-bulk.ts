import "server-only";

import type { NextRequest } from "next/server";

import { BULK_BODY_BYTES } from "@/constants/admin/list";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { staffCatalogWrite } from "@/lib/api-handlers/admin/staff-catalog-write";
import { productTags } from "@/lib/cache/catalog-tags";
import { refreshTags } from "@/lib/cache/refresh-tags";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  productBulkRequestSchema,
  productBulkResultSchema,
} from "@/validations/api/admin/product-bulk-schemas";

// POST /admin/api/products/bulk { action, ids, categoryId? }: products.edit, 60/min per staff
// member. Each changed product's shop pages refresh at once (plan 17 §4).
export async function staffProductBulk(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const auth = await staffCatalogWrite(request, requestId, "products.edit");
  if (!auth.ok) return auth.response;
  const parsed = productBulkRequestSchema.safeParse(
    await readJsonBody(request, BULK_BODY_BYTES),
  );
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const result = await callDataSource(
    {
      method: "POST",
      path: "/admin/products/bulk",
      body: parsed.data,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    productBulkResultSchema,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  refreshTags(result.data.updated.flatMap((product) => productTags(product)));
  return jsonData(result.data, undefined, requestId);
}
