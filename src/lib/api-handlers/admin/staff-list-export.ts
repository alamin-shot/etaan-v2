import "server-only";

import type { NextRequest } from "next/server";

import { LIST_EXPORTS } from "@/constants/admin/list-tools";
import { isExportList } from "@/lib/admin/list/export-href";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { LIST_FILES } from "@/lib/api-handlers/admin/list-files";
import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
import { jsonErrorOf } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";

// GET /admin/export/{list}?…: the rows the list's filters show, as a CSV file (plan 26 A).
export async function staffListExport(request: NextRequest, list: string) {
  const requestId = requestIdOf(request.headers);
  if (!isModuleOn("listTools") || !isExportList(list))
    return jsonErrorOf(404, "NOT_FOUND", "Not found.", requestId);
  const auth = await assertStaff(request, requestId, LIST_EXPORTS[list]);
  if (!auth.ok) return auth.response;
  return LIST_FILES[list]({
    params: Object.fromEntries(request.nextUrl.searchParams),
    headers: staffHeaders(request, requestId, auth.accessToken),
    requestId,
  });
}
