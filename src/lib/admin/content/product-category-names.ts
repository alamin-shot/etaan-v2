import { categoryNames } from "@/lib/admin/content/category-names";
import type { CategoryTree } from "@/types/api/catalog";

// Only categories that hold products themselves. "New in", "Best sellers" and "Sale" fill
// themselves, so the backend refuses them for coupons, flash sales and the stock report (D-339).
export const productCategoryNames = (tree: CategoryTree) =>
  categoryNames(
    tree
      .filter(({ kind }) => kind !== "collection")
      .map((audience) => ({
        ...audience,
        children: audience.children.filter(({ kind }) => kind !== "collection"),
      })),
  );
