import "server-only";

import type { NextRequest } from "next/server";
import type { z } from "zod";

import { staffHeaders } from "@/lib/admin/staff-headers";
import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
import { staffCatalogWrite } from "@/lib/api-handlers/admin/staff-catalog-write";
import { jsonError, jsonErrorOf } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { isCategoryPath } from "@/lib/catalog/is-slug";
import type { CategoryCall } from "@/types/admin/category-call";

const BODY_BYTES = 8_192;

// One staff category call (L3, D-268): reads need the permission; writes also need same origin
// and the catalogue write limit. The body is checked here first. → the answer, or the response.
export async function staffCategoryCall<T>(
  request: NextRequest,
  call: CategoryCall,
  schema: z.ZodType<T>,
) {
  const requestId = requestIdOf(request.headers);
  const fail = (response: Response) => ({ ok: false as const, response });
  const auth =
    call.method === "GET"
      ? await assertStaff(request, requestId, call.permission)
      : await staffCatalogWrite(request, requestId, call.permission);
  if (!auth.ok) return fail(auth.response);
  if (call.path !== undefined && !isCategoryPath(call.path)) {
    const message = "This category does not exist.";
    return fail(jsonErrorOf(404, "NOT_FOUND", message, requestId));
  }
  let body: unknown;
  if (call.body) {
    const parsed = call.body.safeParse(await readJsonBody(request, BODY_BYTES));
    if (!parsed.success) return fail(validationFailed(parsed.error, requestId));
    body = parsed.data;
  }
  const result = await callDataSource(
    {
      method: call.method,
      path: `/admin/categories${call.path === undefined ? "" : `/${call.path}`}${call.suffix ?? ""}`,
      body,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    schema,
  );
  return result.ok
    ? { ok: true as const, data: result.data, input: body, requestId }
    : fail(jsonError(result.error, requestId));
}
