import { MOCK_SIZE_SETS } from "@/mocks/data/catalog/options";
import { MOCK_PRODUCT_GROUPS } from "@/mocks/data/catalog/products";
import type { MockCategory } from "@/types/mocks/catalog";

// Which size set a product uses (D-262): its main category's set from the seed groups, except
// the Baby age group (baby sizes), as the seed builder does.
export const CATEGORY_SIZE_SETS: Record<string, string> = Object.fromEntries(
  MOCK_PRODUCT_GROUPS.map((group) => [group.category, group.sizeSet]),
);

export const AGE_GROUP_SIZE_SETS: Record<string, string> = {
  "juniors/baby": "baby",
};

// Age groups are categories straight under Juniors (Boys, Girls, Baby).
export const isAgeGroup = (id: string) =>
  /^juniors\/(boys|girls|baby)$/.test(id);

// The category's own size set (seed or set when created, L3), Baby's for the Baby age group.
export function sizeSetFor(
  categories: MockCategory[],
  categoryId: string,
  ageGroup: string | null,
) {
  return (
    (ageGroup && AGE_GROUP_SIZE_SETS[ageGroup]) ||
    categories.find((c) => c.id === categoryId && c.kind === "category")
      ?.sizeSet ||
    null
  );
}

export const sizesOf = (sizeSet: string) => MOCK_SIZE_SETS[sizeSet] ?? [];
