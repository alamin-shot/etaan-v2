import type { z } from "zod";

import type {
  purchaseListSchema,
  purchaseQuerySchema,
  purchaseRowSchema,
  purchaseSchema,
  purchaseUpdateSchema,
  purchaseWriteSchema,
} from "@/validations/api/admin/purchase-schemas";
import type {
  productCostSchema,
  stockCountSchema,
  stockHistoryQuerySchema,
  stockHistorySchema,
} from "@/validations/api/admin/stock-history-schemas";
import type {
  supplierListSchema,
  supplierQuerySchema,
  supplierRowSchema,
  supplierSchema,
  supplierUpdateSchema,
  supplierWriteSchema,
} from "@/validations/api/admin/supplier-schemas";

export type PurchaseQuery = z.infer<typeof purchaseQuerySchema>;
export type PurchaseRow = z.infer<typeof purchaseRowSchema>;
export type PurchaseList = z.infer<typeof purchaseListSchema>;
export type Purchase = z.infer<typeof purchaseSchema>;
export type PurchaseWrite = z.infer<typeof purchaseWriteSchema>;
export type PurchaseUpdate = z.infer<typeof purchaseUpdateSchema>;
export type SupplierQuery = z.infer<typeof supplierQuerySchema>;
export type SupplierRow = z.infer<typeof supplierRowSchema>;
export type SupplierList = z.infer<typeof supplierListSchema>;
export type Supplier = z.infer<typeof supplierSchema>;
export type SupplierWrite = z.infer<typeof supplierWriteSchema>;
export type SupplierUpdate = z.infer<typeof supplierUpdateSchema>;
export type StockHistoryQuery = z.infer<typeof stockHistoryQuerySchema>;
export type StockHistory = z.infer<typeof stockHistorySchema>;
export type StockChange = StockHistory["items"][number];
export type StockCount = z.infer<typeof stockCountSchema>;
export type ProductCost = z.infer<typeof productCostSchema>;
