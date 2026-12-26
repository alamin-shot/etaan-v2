import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import { adminProductDetailSchema } from "@/validations/api/admin/product-editor-schemas";
import { productBulkResultSchema } from "@/validations/api/admin/product-bulk-schemas";
import { stockResultSchema } from "@/validations/api/admin/product-stock-schemas";
import type {
  ProductBulkRequest,
  ProductEditable,
  ProductUpdate,
  StockUpdate,
} from "@/types/api/admin/products";

// Product services (plan 17 §3, D-262): /products/* only.
export const bulkProducts = (body: ProductBulkRequest) =>
  adminRequest(
    { method: "POST", url: "/products/bulk", data: body },
    productBulkResultSchema,
  );

export const createProduct = (body: ProductEditable) =>
  adminRequest(
    { method: "POST", url: "/products", data: body },
    adminProductDetailSchema,
  );

export const getProduct = (id: string) =>
  adminRequest(
    { method: "GET", url: `/products/${id}` },
    adminProductDetailSchema,
  );

export const updateProduct = (id: string, body: ProductUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/products/${id}`, data: body },
    adminProductDetailSchema,
  );

export const deleteProduct = (id: string) =>
  adminRequest({ method: "DELETE", url: `/products/${id}` }, z.undefined());

export const duplicateProduct = (id: string) =>
  adminRequest(
    { method: "POST", url: `/products/${id}/duplicate` },
    adminProductDetailSchema,
  );

export const updateStock = (id: string, body: StockUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/products/${id}/stock`, data: body },
    stockResultSchema,
  );
