import "server-only";

import type { NextRequest } from "next/server";

import { staffHeaders } from "@/lib/admin/staff-headers";
import { productsCsv } from "@/lib/admin/products/products-csv";
import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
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

const queryOf = (request: NextRequest) =>
  Object.fromEntries(request.nextUrl.searchParams);

// GET /api/admin/products?q&status&category&type&season&fit&stock&sort&page: products.view.
export async function staffProducts(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const auth = await assertStaff(request, requestId, "products.view");
  if (!auth.ok) return auth.response;
  const query = adminProductQuerySchema.safeParse(queryOf(request));
  if (!query.success) return validationFailed(query.error, requestId);
  const result = await callDataSource(
    {
      method: "GET",
      path: "/admin/products",
      query: query.data,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    adminProductListSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}

// GET /api/admin/products/options: filter and category choices. products.view.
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

// GET /api/admin/products/export?…filters | ids → CSV download. products.export.
export async function staffProductExport(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const auth = await assertStaff(request, requestId, "products.export");
  if (!auth.ok) return auth.response;
  const query = productExportQuerySchema.safeParse(queryOf(request));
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
  return new Response(`﻿${productsCsv(result.data.items)}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="products-${day}.csv"`,
      "Cache-Control": "no-store",
      "X-Request-Id": requestId,
    },
  });
}
