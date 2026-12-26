import "server-only";

import type { NextRequest } from "next/server";
import type { z } from "zod";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
import { csvResponse } from "@/lib/api-proxy/csv-response";
import { jsonError, jsonErrorOf } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import type { StaffCsvExport } from "@/types/admin/staff-read";
import type { QueryValue } from "@/types/data-source/request";

// A list of an admin part as a CSV file: the part is on, the permission, a checked query, then the
// rows the backend allows this person to export.
export async function staffCsvExport<
  Q extends z.ZodType<Record<string, QueryValue>>,
  R extends z.ZodType,
>(request: NextRequest, call: StaffCsvExport<Q, R>) {
  const requestId = requestIdOf(request.headers);
  if (!isModuleOn(call.module))
    return jsonErrorOf(404, "NOT_FOUND", "Not found.", requestId);
  const auth = await assertStaff(request, requestId, call.permission);
  if (!auth.ok) return auth.response;
  const query = call.query.safeParse(
    Object.fromEntries(request.nextUrl.searchParams),
  );
  if (!query.success) return validationFailed(query.error, requestId);
  const result = await callDataSource(
    {
      method: "GET",
      ...call.read(query.data),
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    call.result,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  const { csv, name } = call.file(result.data, query.data);
  return csvResponse(csv, name, requestId);
}
