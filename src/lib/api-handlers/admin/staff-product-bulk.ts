import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
import { productTags } from "@/lib/cache/catalog-tags";
import { refreshTags } from "@/lib/cache/refresh-tags";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import {
  productBulkRequestSchema,
  productBulkResultSchema,
} from "@/validations/api/admin/product-bulk-schemas";

// POST /api/admin/products/bulk { action, ids, categoryId? }: products.edit, 60/min per staff
// member. Each changed product's shop pages refresh at once (plan 17 §4).
export async function staffProductBulk(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const auth = await assertStaff(request, requestId, "products.edit");
  if (!auth.ok) return auth.response;
  const limit = await rateLimit(
    RATE_LIMITS.adminCatalogWrite,
    auth.me.staff.id,
  );
  if (!limit.allowed) {
    return tooManyRequests(limit.retryAfterSeconds, requestId);
  }
  const parsed = productBulkRequestSchema.safeParse(
    await readJsonBody(request),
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
