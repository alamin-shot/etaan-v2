import { categoryProducts } from "@/mocks/helpers/category-products";
import { findCategory } from "@/mocks/helpers/find-category";
import { productImage } from "@/mocks/helpers/product-image";
import { coverImages } from "@/mocks/helpers/product-photos";
import type { MockCatalog } from "@/types/mocks/catalog";

// A tile linking to a category, pictured by its best-ranked product (any shown product when the
// category is empty). Zero tiles when the category no longer exists (deleted in the admin), so callers flatMap.
export function categoryTile(catalog: MockCatalog, id: string, now: Date) {
  const category = findCategory(catalog.categories, id);
  if (!category) return [];
  const [cover = catalog.products[0]] = [
    ...categoryProducts(catalog, category, now),
  ].sort((a, b) => a.salesRank - b.salesRank);
  if (!cover) return [];
  return [
    {
      title: category.name,
      href: `/c/${id}` as const,
      image:
        coverImages(cover).main ??
        productImage(cover, cover.colours[0] ?? "", "front"),
    },
  ];
}
