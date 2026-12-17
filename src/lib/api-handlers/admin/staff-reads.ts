import "server-only";

import type { NextRequest } from "next/server";

import { staffHeaders } from "@/lib/admin/staff-headers";
import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  auditListSchema,
  auditQuerySchema,
} from "@/validations/api/admin/audit-schemas";
import {
  overviewQuerySchema,
  overviewSchema,
} from "@/validations/api/admin/overview-schemas";

// GET /api/admin/auth/me → { staff, session }.
export async function staffMe(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const auth = await assertStaff(request, requestId);
  return auth.ok ? jsonData(auth.me, undefined, requestId) : auth.response;
}

const queryOf = (request: NextRequest) =>
  Object.fromEntries(request.nextUrl.searchParams);

// GET /api/admin/overview?range&from&to: overview.view (plan 16 §6).
export async function staffOverview(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const auth = await assertStaff(request, requestId, "overview.view");
  if (!auth.ok) return auth.response;
  const query = overviewQuerySchema.safeParse(queryOf(request));
  if (!query.success) return validationFailed(query.error, requestId);
  const result = await callDataSource(
    {
      method: "GET",
      path: "/admin/overview",
      query: query.data,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    overviewSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}

// GET /api/admin/audit?page&pageSize&entity&actor: audit.view (D-150).
export async function staffAudit(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const auth = await assertStaff(request, requestId, "audit.view");
  if (!auth.ok) return auth.response;
  const query = auditQuerySchema.safeParse(queryOf(request));
  if (!query.success) return validationFailed(query.error, requestId);
  const result = await callDataSource(
    {
      method: "GET",
      path: "/admin/audit",
      query: query.data,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    auditListSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
