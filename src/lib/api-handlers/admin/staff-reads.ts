import "server-only";

import type { NextRequest } from "next/server";

import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
import { staffRead } from "@/lib/api-handlers/admin/staff-read";
import { jsonData } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import {
  auditListSchema,
  auditQuerySchema,
} from "@/validations/api/admin/audit-schemas";
import { adminOrderListSchema } from "@/validations/api/admin/order-schemas";
import { adminOrderQuerySchema } from "@/validations/api/admin/order-query-schemas";
import {
  overviewQuerySchema,
  overviewSchema,
} from "@/validations/api/admin/overview-schemas";

// GET /auth/me → { staff, session }.
export async function staffMe(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const auth = await assertStaff(request, requestId);
  return auth.ok ? jsonData(auth.me, undefined, requestId) : auth.response;
}

// GET /overview?range&from&to: overview.view (plan 16 §6).
export const staffOverview = (request: NextRequest) =>
  staffRead(request, {
    permission: "overview.view",
    path: "/admin/overview",
    query: overviewQuerySchema,
    result: overviewSchema,
  });

// GET /audit?page&pageSize&entity&actor: audit.view (D-150).
export const staffAudit = (request: NextRequest) =>
  staffRead(request, {
    permission: "audit.view",
    path: "/admin/audit",
    query: auditQuerySchema,
    result: auditListSchema,
  });

// GET /orders?q&status&payment&from&to&page: orders.view. Ctrl K searches with it (D-310).
export const staffOrders = (request: NextRequest) =>
  staffRead(request, {
    permission: "orders.view",
    path: "/admin/orders",
    query: adminOrderQuerySchema,
    result: adminOrderListSchema,
  });
