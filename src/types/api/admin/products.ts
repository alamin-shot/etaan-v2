import type { z } from "zod";

import type {
  productBulkRequestSchema,
  productBulkResultSchema,
  productExportQuerySchema,
  productExportRowSchema,
  productOptionsSchema,
} from "@/validations/api/admin/product-bulk-schemas";
import type {
  adminProductDetailSchema,
  productEditableSchema,
  productUpdateSchema,
} from "@/validations/api/admin/product-editor-schemas";
import type {
  stockLineSchema,
  stockResultSchema,
  stockUpdateSchema,
} from "@/validations/api/admin/product-stock-schemas";
import type {
  adminProductListSchema,
  adminProductQuerySchema,
  adminProductRowSchema,
  stockQuerySchema,
} from "@/validations/api/admin/product-schemas";

export type AdminProductQuery = z.output<typeof adminProductQuerySchema>;
export type StockQuery = z.output<typeof stockQuerySchema>;
export type AdminProductRow = z.infer<typeof adminProductRowSchema>;
export type AdminProductList = z.infer<typeof adminProductListSchema>;
export type ProductBulkRequest = z.infer<typeof productBulkRequestSchema>;
export type ProductBulkResult = z.infer<typeof productBulkResultSchema>;
export type ProductOptions = z.infer<typeof productOptionsSchema>;
export type ProductExportQuery = z.output<typeof productExportQuerySchema>;
export type ProductExportRow = z.infer<typeof productExportRowSchema>;

export type ProductEditable = z.infer<typeof productEditableSchema>;
export type ProductUpdate = z.infer<typeof productUpdateSchema>;
export type AdminProductDetail = z.infer<typeof adminProductDetailSchema>;

export type StockLine = z.infer<typeof stockLineSchema>;
export type StockUpdate = z.infer<typeof stockUpdateSchema>;
export type StockResult = z.infer<typeof stockResultSchema>;
