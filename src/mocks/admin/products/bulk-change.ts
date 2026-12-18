import { isAudience } from "@/lib/catalog/is-audience";
import type { ProductBulkRequest } from "@/types/api/admin/products";
import type { MockProduct } from "@/types/mocks/catalog";

// One product under a bulk action → its new version, or null when nothing changes (already in
// that state), so it is neither saved, audited nor refreshed in the shop cache.
export function bulkChange(
  product: MockProduct,
  body: ProductBulkRequest,
  now: string,
): MockProduct | null {
  const saved = (next: Partial<MockProduct>): MockProduct => ({
    ...product,
    ...next,
    version: product.version + 1,
    updatedAt: now,
  });
  if (body.action === "publish") {
    if (product.status === "active") return null;
    return saved({
      status: "active",
      publishedAt: product.status === "draft" ? now : product.publishedAt,
    });
  }
  if (body.action === "archive") {
    return product.status === "archived" ? null : saved({ status: "archived" });
  }
  if (product.categories[0] === body.categoryId) return null;
  const audience = body.categoryId.split("/")[0] ?? "";
  if (!isAudience(audience)) return null;
  // Extra categories (age groups) only stay within the same audience.
  const extras =
    audience === product.audience ? product.categories.slice(1) : [];
  return saved({ audience, categories: [body.categoryId, ...extras] });
}
