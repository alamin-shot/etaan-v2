import { isDeletable } from "@/mocks/admin/products/facts";
import { isAgeGroup } from "@/mocks/admin/products/size-set";
import { SAMPLE_DESCRIPTION } from "@/mocks/data/catalog/product-copy";
import { updatedAtOf } from "@/mocks/admin/products/rows";
import { photosOf } from "@/mocks/helpers/product-photos";
import { stockLines, thresholdOf } from "@/mocks/helpers/stock";
import type { AdminProductDetail } from "@/types/api/admin/products";
import type { MockProduct } from "@/types/mocks/catalog";

// A mock product as the editor sees it (D-262). Seed products show the sample description.
export function toAdminDetail(product: MockProduct): AdminProductDetail {
  const [categoryId = "", ...extras] = product.categories;
  return {
    id: product.id,
    version: product.version,
    deletable: isDeletable(product),
    formerSlugs: product.formerSlugs ?? [],
    updatedAt: updatedAtOf(product),
    name: product.name,
    slug: product.slug,
    description: product.description ?? SAMPLE_DESCRIPTION,
    categoryId,
    ageGroup: extras.find(isAgeGroup) ?? null,
    productType: product.productType,
    fit: product.fit ?? null,
    season: product.season ?? null,
    status: product.status,
    colours: [...product.colours],
    sizes: [...product.sizes],
    price: product.price,
    compareAtPrice: product.compareAtPrice ?? null,
    seoTitle: product.seoTitle ?? "",
    seoDescription: product.seoDescription ?? "",
    lowStockThreshold: thresholdOf(product),
    stock: stockLines(product),
    photos: photosOf(product).map(({ src, ...photo }) => ({
      ...photo,
      url: src,
    })),
  };
}
