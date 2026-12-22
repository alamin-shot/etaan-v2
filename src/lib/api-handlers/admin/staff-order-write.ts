import "server-only";

import type { NextRequest } from "next/server";
import type { z } from "zod";

import { BULK_BODY_BYTES } from "@/constants/admin/list";
import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { staffCatalogWrite } from "@/lib/api-handlers/admin/staff-catalog-write";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { refreshTags } from "@/lib/cache/refresh-tags";
import { callDataSource } from "@/lib/data-source/call-data-source";
import type { StaffOrderWrite } from "@/types/admin/order-call";

// Every order change by staff (plan 22 §4.8): same origin, the permission, 60 a minute per staff
// member, a checked body, then the backend, which checks everything again.
export async function staffOrderWrite<B extends z.ZodType, R extends z.ZodType>(
  request: NextRequest,
  call: StaffOrderWrite<B, R>,
) {
  const requestId = requestIdOf(request.headers);
  const auth = await staffCatalogWrite(
    request,
    requestId,
    call.permission,
    RATE_LIMITS.adminOrderWrite,
  );
  if (!auth.ok) return auth.response;
  const body = call.body.safeParse(
    await readJsonBody(request, BULK_BODY_BYTES),
  );
  if (!body.success) return validationFailed(body.error, requestId);
  const result = await callDataSource(
    {
      method: call.method,
      path: call.path,
      body: body.data,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    call.result,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  refreshTags(call.tags?.(result.data) ?? []);
  return jsonData(result.data, undefined, requestId);
}
