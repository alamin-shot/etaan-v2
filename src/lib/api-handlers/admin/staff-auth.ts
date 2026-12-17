import "server-only";

import type { NextRequest } from "next/server";

import { readAdminCookies } from "@/lib/admin/admin-cookies";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { jsonError, jsonErrorOf } from "@/lib/api-proxy/json-response";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { staffMeResponseSchema } from "@/validations/api/admin/staff-schemas";
import type { PermissionCode } from "@/types/admin/staff";

// The signed-in staff member of an /api/admin call, or the error to send: no `adm_at` but a
// refresh token → 401 TOKEN_EXPIRED (the client refreshes); none → 401 UNAUTHENTICATED.
// With `code`, a missing permission → 403 before any backend data call (D-149 layer 4).
export async function assertStaff(
  request: NextRequest,
  requestId: string,
  code?: PermissionCode,
) {
  const { accessToken, refreshToken } = readAdminCookies(request);
  const fail = (status: number, errorCode: string, message: string) => ({
    ok: false as const,
    response: jsonErrorOf(status, errorCode, message, requestId),
  });
  if (!accessToken) {
    return refreshToken
      ? fail(401, "TOKEN_EXPIRED", "Session expired.")
      : fail(401, "UNAUTHENTICATED", "Not signed in.");
  }
  const result = await callDataSource(
    {
      method: "GET",
      path: "/admin/auth/me",
      headers: staffHeaders(request, requestId, accessToken),
    },
    staffMeResponseSchema,
  );
  if (!result.ok) {
    return { ok: false as const, response: jsonError(result.error, requestId) };
  }
  if (code && !result.data.staff.permissions.includes(code)) {
    return fail(403, "FORBIDDEN", "Forbidden.");
  }
  return { ok: true as const, me: result.data, accessToken };
}
