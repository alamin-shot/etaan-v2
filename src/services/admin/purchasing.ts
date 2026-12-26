import { adminRequest } from "@/lib/admin/http/admin-request";
import { purchaseSchema } from "@/validations/api/admin/purchase-schemas";
import {
  productCostSchema,
  stockCountResultSchema,
} from "@/validations/api/admin/stock-history-schemas";
import { supplierSchema } from "@/validations/api/admin/supplier-schemas";
import type {
  PurchaseUpdate,
  PurchaseWrite,
  StockCount,
  SupplierUpdate,
  SupplierWrite,
} from "@/types/api/admin/purchasing";

// Purchases, suppliers, stock counts and costs (BACKEND-ADMIN §16).
export const createPurchase = (data: PurchaseWrite, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/purchases", data, idempotencyKey },
    purchaseSchema,
  );

export const updatePurchase = (id: string, data: PurchaseUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/purchases/${id}`, data },
    purchaseSchema,
  );

export const movePurchase = (
  id: string,
  step: "receive" | "cancel",
  version: number,
  idempotencyKey: string,
) =>
  adminRequest(
    {
      method: "POST",
      url: `/purchases/${id}/${step}`,
      data: { version },
      idempotencyKey,
    },
    purchaseSchema,
  );

export const createSupplier = (data: SupplierWrite, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/suppliers", data, idempotencyKey },
    supplierSchema,
  );

export const updateSupplier = (id: string, data: SupplierUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/suppliers/${id}`, data },
    supplierSchema,
  );

export const saveStockCount = (data: StockCount, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/stock/count", data, idempotencyKey },
    stockCountResultSchema,
  );

export const saveProductCost = (productId: string, cost: number) =>
  adminRequest(
    { method: "PUT", url: `/products/${productId}/cost`, data: { cost } },
    productCostSchema,
  );
