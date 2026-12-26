import type { z } from "zod";

import type {
  collectionListSchema,
  collectionQuerySchema,
  collectionSchema,
  collectionUpdateSchema,
  collectionWriteSchema,
} from "@/validations/api/admin/collection-schemas";
import type {
  productImportResultSchema,
  productImportRowSchema,
  productImportSchema,
} from "@/validations/api/admin/product-import-schemas";

// Import and collections (BACKEND-ADMIN §17).
export type ProductImportRow = z.output<typeof productImportRowSchema>;
export type ProductImport = z.output<typeof productImportSchema>;
export type ProductImportResult = z.output<typeof productImportResultSchema>;
export type CollectionQuery = z.output<typeof collectionQuerySchema>;
export type CollectionList = z.output<typeof collectionListSchema>;
export type CollectionRow = CollectionList["items"][number];
export type Collection = z.output<typeof collectionSchema>;
export type CollectionWrite = z.output<typeof collectionWriteSchema>;
export type CollectionUpdate = z.output<typeof collectionUpdateSchema>;
