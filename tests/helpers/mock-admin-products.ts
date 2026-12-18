import { adminGet, dataOf } from "./mock-admin";
import { testRouter } from "./mock-router";
import { adminProductListSchema } from "@/validations/api/admin/product-schemas";

// Calls into the mock products routes (A2 batch 3), shared by the products mock tests.
export const listProducts = async (
  token: string,
  query: Record<string, string> = {},
) =>
  adminProductListSchema.parse(
    dataOf((await adminGet("/admin/products", token, query)).body),
  );

export const bulkProducts = (token: string, body: unknown) =>
  testRouter({
    method: "POST",
    path: "/admin/products/bulk",
    body,
    headers: { authorization: `Bearer ${token}` },
  });
