import { dataOf } from "./mock-admin";
import { testRouter } from "./mock-router";
import type { SkuAvailability as Sku } from "@/types/api/catalog";
import type { DataSourceRequest } from "@/types/data-source/request";

// Cart mock calls for tests (L5): a cart session header and a SKU finder over a few products.
const headers = (session: string) => ({ "x-cart-session": session });
export const cartCall = (
  session: string,
  method: "GET" | "POST" | "PATCH" | "DELETE",
  path: DataSourceRequest["path"],
  body?: object,
) => testRouter({ method, path, body, headers: headers(session) });
const skus = async (slug: string) =>
  dataOf<Sku[]>(
    (
      await testRouter({
        method: "GET",
        path: `/catalog/products/${slug}/availability`,
      })
    ).body,
  );
export const pickSku = async (want: (sku: Sku) => boolean) => {
  for (const slug of [
    "oxford-shirt",
    "linen-trousers",
    "drawstring-trousers",
    "denim-shirt",
    "pocket-tee",
  ]) {
    const found = (await skus(slug)).find(want);
    if (found) return found;
  }
  throw new Error("no SKU found");
};
