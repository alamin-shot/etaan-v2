import { rowFacts, slugOf } from "@/mocks/admin/categories/category-info";
import type { AdminCategoryDetail } from "@/types/api/admin/categories";
import type { MockCategory, MockProduct } from "@/types/mocks/catalog";

// A mock category as the editor sees it (L3, D-268).
export function toCategoryDetail(
  categories: MockCategory[],
  all: MockProduct[],
  category: MockCategory,
): AdminCategoryDetail {
  return {
    ...rowFacts(categories, all, category),
    name: category.name,
    slug: slugOf(category.id),
    description: category.description,
    seoTitle: category.seoTitle ?? "",
    seoDescription: category.seoDescription ?? "",
    sizeSet: category.sizeSet ?? null,
    version: category.version ?? 1,
    formerPaths: category.formerIds ?? [],
  };
}
