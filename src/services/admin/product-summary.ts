import "server-only";

import { staffData } from "@/lib/admin/staff-data";
import { adminProductListSchema } from "@/validations/api/admin/product-schemas";

// Product counts over the whole catalogue; the backend sends them with every page of the list.
export const getProductSummary = () =>
  staffData(
    { method: "GET", path: "/admin/products", query: { stock: "out" } },
    adminProductListSchema.pick({ summary: true }),
  );
