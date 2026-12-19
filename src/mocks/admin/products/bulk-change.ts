import {
  isAgeGroup,
  sizeSetFor,
  sizesOf,
} from "@/mocks/admin/products/size-set";
import { isAudience } from "@/lib/catalog/is-audience";
import { photosOf } from "@/mocks/helpers/product-photos";
import type { ProductBulkRequest } from "@/types/api/admin/products";
import type { MockCategory, MockProduct } from "@/types/mocks/catalog";

// One product under a bulk action → its new version, or null when nothing changes (already in
// that state), so it is neither saved, audited nor refreshed in the shop cache.
export function bulkChange(
  product: MockProduct,
  body: ProductBulkRequest,
  now: string,
  categories: MockCategory[],
): MockProduct | null {
  const saved = (next: Partial<MockProduct>): MockProduct => ({
    ...product,
    ...next,
    version: product.version + 1,
    updatedAt: now,
  });
  if (body.action === "publish") {
    if (product.status === "active") return null;
    // A colour without a photo can't go live (D-264): such products are left as they are.
    const photos = photosOf(product);
    if (product.colours.some((c) => !photos.some((p) => p.colour === c))) {
      return null;
    }
    return saved({
      status: "active",
      publishedAt: product.status === "draft" ? now : product.publishedAt,
      neverPublished: undefined,
    });
  }
  if (body.action === "archive") {
    return product.status === "archived"
      ? null
      : saved({ status: "archived", neverPublished: undefined });
  }
  if (product.categories[0] === body.categoryId) return null;
  const audience = body.categoryId.split("/")[0] ?? "";
  if (!isAudience(audience)) return null;
  // Extra categories (age groups) only stay within the same audience.
  const extras =
    audience === product.audience ? product.categories.slice(1) : [];
  // A new size set (e.g. men's tops → women's tops) starts with all of its sizes (D-262).
  const sizeSet = sizeSetFor(
    categories,
    body.categoryId,
    extras.find(isAgeGroup) ?? null,
  );
  const sizes =
    sizeSet && sizeSet !== product.sizeSet
      ? { sizeSet, sizes: sizesOf(sizeSet) }
      : {};
  return saved({
    audience,
    categories: [body.categoryId, ...extras],
    ...sizes,
  });
}
