import "server-only";

import { cacheTags } from "@/lib/cache/cache-tags";
import { productTags } from "@/lib/cache/catalog-tags";
import { refreshTags } from "@/lib/cache/refresh-tags";
import type { AdminProductDetail } from "@/types/api/admin/products";

// After an editor save: the product's shop caches, plus every former address so it stops serving
// the old page and starts the 308 (D-262). Drafts were never on the shop: nothing to refresh.
export function refreshEditedProduct(
  product: AdminProductDetail,
  wasPublic: boolean,
) {
  if (!wasPublic && product.status === "draft") return;
  refreshTags([
    ...productTags(product),
    ...product.formerSlugs.map(cacheTags.productSlug),
  ]);
}
