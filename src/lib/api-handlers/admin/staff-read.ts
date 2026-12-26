import "server-only";

import type { NextRequest } from "next/server";
import type { z } from "zod";

import { staffHeaders } from "@/lib/admin/staff-headers";
import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import type { StaffRead } from "@/types/admin/staff-read";
import type { QueryValue } from "@/types/data-source/request";

// Every list the staff console reads from the browser: the staff session, the permission, a checked
// query, then the backend, which checks the role again.
export async function staffRead<
  Q extends z.ZodType<Record<string, QueryValue>>,
  R extends z.ZodType,
>(request: NextRequest, call: StaffRead<Q, R>) {
  const requestId = requestIdOf(request.headers);
  const auth = await assertStaff(request, requestId, call.permission);
  if (!auth.ok) return auth.response;
  const query = call.query.safeParse(
    Object.fromEntries(request.nextUrl.searchParams),
  );
  if (!query.success) return validationFailed(query.error, requestId);
  const result = await callDataSource(
    {
      method: "GET",
      path: call.path,
      query: query.data,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    call.result,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
