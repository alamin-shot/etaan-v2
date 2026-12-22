import "server-only";

import { staffProductBulk } from "@/lib/api-handlers/admin/staff-product-bulk";
import {
  staffProductCreate,
  staffProductDuplicate,
} from "@/lib/api-handlers/admin/staff-product-create";
import {
  staffProduct,
  staffProductDelete,
  staffProductUpdate,
} from "@/lib/api-handlers/admin/staff-product-editor";
import { staffProductStock } from "@/lib/api-handlers/admin/staff-product-stock";
import {
  staffProductOptions,
  staffProducts,
} from "@/lib/api-handlers/admin/staff-products";
import type { ServerRoute } from "@/types/server-functions/server-call";

// Products (plan 17, L2). The CSV download has its own address, /admin/products/export.
export const STAFF_PRODUCT_ROUTES: readonly ServerRoute[] = [
  { method: "GET", pattern: "/products", handler: staffProducts },
  { method: "POST", pattern: "/products", handler: staffProductCreate },
  { method: "POST", pattern: "/products/bulk", handler: staffProductBulk },
  { method: "GET", pattern: "/products/options", handler: staffProductOptions },
  {
    method: "GET",
    pattern: "/products/:id",
    handler: (request, { id = "" }) => staffProduct(request, id),
  },
  {
    method: "PATCH",
    pattern: "/products/:id",
    handler: (request, { id = "" }) => staffProductUpdate(request, id),
  },
  {
    method: "DELETE",
    pattern: "/products/:id",
    handler: (request, { id = "" }) => staffProductDelete(request, id),
  },
  {
    method: "POST",
    pattern: "/products/:id/duplicate",
    handler: (request, { id = "" }) => staffProductDuplicate(request, id),
  },
  {
    method: "PATCH",
    pattern: "/products/:id/stock",
    handler: (request, { id = "" }) => staffProductStock(request, id),
  },
];
