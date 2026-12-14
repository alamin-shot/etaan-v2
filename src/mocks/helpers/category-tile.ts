import { MOCK_PRODUCTS } from "@/mocks/data/catalog/products";
import { categoryProducts } from "@/mocks/helpers/category-products";
import { findCategory } from "@/mocks/helpers/find-category";
import { productImage } from "@/mocks/helpers/product-image";
import type { Locale } from "@/types/i18n/locale";

// A tile linking to a category, pictured by its best-ranked product.
export function categoryTile(id: string, locale: Locale, now: Date) {
  const category = findCategory(id);
  if (!category) throw new Error(`Unknown mock category ${id}`);
  const [cover = MOCK_PRODUCTS[0]] = [...categoryProducts(category, now)].sort(
    (a, b) => a.salesRank - b.salesRank,
  );
  if (!cover) throw new Error("Mock catalogue is empty");
  return {
    title: category.name[locale],
    href: `/c/${id}` as const,
    image: productImage(cover, cover.colours[0], "front", locale),
  };
}
