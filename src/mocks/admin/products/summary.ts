import { productStock } from "@/mocks/helpers/stock";
import type { AdminProductList } from "@/types/api/admin/products";
import type { MockProduct } from "@/types/mocks/catalog";

// Counts over the whole catalogue, whatever the filters: each equals the total of the list it
// links to (all, status=active, stock=low, stock=out).
export function productsSummary(
  products: readonly MockProduct[],
): AdminProductList["summary"] {
  const stock = products.map(productStock);
  return {
    total: products.length,
    active: products.filter((p) => p.status === "active").length,
    lowStock: stock.filter((status) => status === "low").length,
    outOfStock: stock.filter((status) => status === "out").length,
  };
}
