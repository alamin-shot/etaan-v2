import "server-only";

import type { NextRequest } from "next/server";
import type { z } from "zod";

import { BULK_BODY_BYTES } from "@/constants/admin/list";
import { IDEMPOTENCY_HEADER } from "@/constants/checkout/checkout";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { staffCatalogWrite } from "@/lib/api-handlers/admin/staff-catalog-write";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
  jsonNoContent,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { refreshTags } from "@/lib/cache/refresh-tags";
import { callDataSource } from "@/lib/data-source/call-data-source";
import type { StaffWrite } from "@/types/admin/staff-write";

// Every change by staff: same origin, the permission, a limit per staff member, a checked body, then
// the backend, which checks everything again.
export async function staffWrite<B extends z.ZodType, R extends z.ZodType>(
  request: NextRequest,
  call: StaffWrite<B, R>,
) {
  const requestId = requestIdOf(request.headers);
  const auth = await staffCatalogWrite(
    request,
    requestId,
    call.permission,
    call.rule,
  );
  if (!auth.ok) return auth.response;
  const key = request.headers.get(IDEMPOTENCY_HEADER);
  if (call.keyed && !key) {
    const message = "The Idempotency-Key is missing.";
    return jsonErrorOf(422, "VALIDATION_FAILED", message, requestId);
  }
  const body = call.body?.safeParse(
    await readJsonBody(request, call.bodyBytes ?? BULK_BODY_BYTES),
  );
  if (body && !body.success) return validationFailed(body.error, requestId);
  const refused = body && (await call.refuse?.(body.data));
  if (refused) {
    return jsonErrorOf(422, refused, "This is not possible.", requestId);
  }
  const result = await callDataSource(
    {
      method: call.method,
      path: call.path,
      body: body?.data,
      headers: {
        ...staffHeaders(request, requestId, auth.accessToken),
        ...(call.keyed && key ? { [IDEMPOTENCY_HEADER]: key } : {}),
      },
    },
    call.result,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  refreshTags(call.tags?.(result.data) ?? []);
  return result.data === undefined
    ? jsonNoContent(requestId)
    : jsonData(result.data, undefined, requestId);
}
