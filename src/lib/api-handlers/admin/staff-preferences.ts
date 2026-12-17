import "server-only";

import type { NextRequest } from "next/server";

import { staffHeaders } from "@/lib/admin/staff-headers";
import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  staffPreferencesRequestSchema,
  staffResponseSchema,
} from "@/validations/api/admin/staff-schemas";

// PATCH /api/admin/me/preferences { theme } → { staff } (D-156): any signed-in staff member.
export async function staffPreferences(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const auth = await assertStaff(request, requestId);
  if (!auth.ok) return auth.response;
  const parsed = staffPreferencesRequestSchema.safeParse(
    await readJsonBody(request),
  );
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const result = await callDataSource(
    {
      method: "PATCH",
      path: "/admin/me/preferences",
      body: parsed.data,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    staffResponseSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
