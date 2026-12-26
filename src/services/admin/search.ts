import { adminRequest } from "@/lib/admin/http/admin-request";
import { adminOrderListSchema } from "@/validations/api/admin/order-schemas";
import { adminProductListSchema } from "@/validations/api/admin/product-schemas";

// What Ctrl K searches (D-310): the same lists as the pages, first page.
export const searchOrders = (q: string) =>
  adminRequest(
    { method: "GET", url: "/orders", params: { q } },
    adminOrderListSchema,
  );

export const searchProducts = (q: string) =>
  adminRequest(
    { method: "GET", url: "/products", params: { q } },
    adminProductListSchema,
  );
