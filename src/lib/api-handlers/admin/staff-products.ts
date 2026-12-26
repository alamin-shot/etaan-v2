import "server-only";

import type { NextRequest } from "next/server";

import { staffHeaders } from "@/lib/admin/staff-headers";
import { productsCsv } from "@/lib/admin/products/products-csv";
import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
import { staffRead } from "@/lib/api-handlers/admin/staff-read";
import { csvResponse } from "@/lib/api-proxy/csv-response";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  productExportQuerySchema,
  productExportSchema,
  productOptionsSchema,
} from "@/validations/api/admin/product-bulk-schemas";
import {
  adminProductListSchema,
  adminProductQuerySchema,
} from "@/validations/api/admin/product-schemas";

// GET /products?q&status&category&type&season&fit&stock&sort&page: products.view.
export const staffProducts = (request: NextRequest) =>
  staffRead(request, {
    permission: "products.view",
    path: "/admin/products",
    query: adminProductQuerySchema,
    result: adminProductListSchema,
  });

// GET /products/options: filter and category choices. products.view.
export async function staffProductOptions(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const auth = await assertStaff(request, requestId, "products.view");
  if (!auth.ok) return auth.response;
  const result = await callDataSource(
    {
      method: "GET",
      path: "/admin/products/options",
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    productOptionsSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}

// GET /products/export?…filters | ids → CSV download. products.export.
export async function staffProductExport(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const auth = await assertStaff(request, requestId, "products.export");
  if (!auth.ok) return auth.response;
  const query = productExportQuerySchema.safeParse(
    Object.fromEntries(request.nextUrl.searchParams),
  );
  if (!query.success) return validationFailed(query.error, requestId);
  const { ids, ...filters } = query.data;
  const result = await callDataSource(
    {
      method: "GET",
      path: "/admin/products/export",
      query: ids ? { ...filters, ids: ids.join(",") } : filters,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    productExportSchema,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  const day = new Date().toISOString().slice(0, 10);
  const csv = productsCsv(result.data.items);
  return csvResponse(csv, `products-${day}`, requestId);
}
