import { adminRequest } from "@/lib/admin/http/admin-request";
import { productBulkResultSchema } from "@/validations/api/admin/product-bulk-schemas";
import type { ProductBulkRequest } from "@/types/api/admin/products";

// Product list services (plan 17 §3): /api/admin/products/* only.
export const bulkProducts = (body: ProductBulkRequest) =>
  adminRequest(
    { method: "POST", url: "/products/bulk", data: body },
    productBulkResultSchema,
  );
