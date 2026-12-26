import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import { collectionSchema } from "@/validations/api/admin/collection-schemas";
import { productImportResultSchema } from "@/validations/api/admin/product-import-schemas";
import type {
  CollectionUpdate,
  CollectionWrite,
  ProductImport,
} from "@/types/api/admin/product-tools";

// Import and collections (BACKEND-ADMIN §17).
export const importProducts = (data: ProductImport, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/products/import", data, idempotencyKey },
    productImportResultSchema,
  );

export const createCollection = (
  data: CollectionWrite,
  idempotencyKey: string,
) =>
  adminRequest(
    { method: "POST", url: "/collections", data, idempotencyKey },
    collectionSchema,
  );

export const updateCollection = (id: string, data: CollectionUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/collections/${id}`, data },
    collectionSchema,
  );

export const deleteCollection = (id: string) =>
  adminRequest({ method: "DELETE", url: `/collections/${id}` }, z.undefined());
