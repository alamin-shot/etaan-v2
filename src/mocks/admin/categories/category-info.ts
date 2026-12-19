import { childrenOf, findCategory } from "@/mocks/helpers/find-category";
import type { MockCategory, MockProduct } from "@/types/mocks/catalog";

// What staff may do with a row (L3, D-268): shop categories under a group are "full".
export function scopeOf(categories: MockCategory[], category: MockCategory) {
  const parent = category.parentId
    ? findCategory(categories, category.parentId)
    : undefined;
  return category.kind === "category" && parent?.kind === "group"
    ? ("full" as const)
    : ("text" as const);
}

// Products of any status that use the category (main or extra).
export const productCount = (all: MockProduct[], id: string) =>
  all.filter((product) => product.categories.includes(id)).length;

export function rowFacts(
  categories: MockCategory[],
  all: MockProduct[],
  category: MockCategory,
) {
  const scope = scopeOf(categories, category);
  const count = productCount(all, category.id);
  return {
    id: category.id,
    kind: category.kind,
    parentId: category.parentId ?? null,
    hidden: category.hidden === true,
    scope,
    productCount: count,
    deletable:
      scope === "full" &&
      count === 0 &&
      childrenOf(categories, category.id).length === 0,
  };
}

// Roots, then each one's children, in stored order (the order staff set), with their depth.
export function treeOrder(categories: MockCategory[]) {
  const rows: { category: MockCategory; depth: number }[] = [];
  const walk = (parentId: string | undefined, depth: number) => {
    for (const category of categories) {
      if (category.parentId !== parentId) continue;
      rows.push({ category, depth });
      walk(category.id, depth + 1);
    }
  };
  walk(undefined, 0);
  return rows;
}

// "men/shirts" → "shirts"; a new slug keeps the audience in front.
export const slugOf = (id: string) => id.split("/").at(-1) ?? id;
export const withSlug = (id: string, slug: string) =>
  id.includes("/") ? `${id.slice(0, id.lastIndexOf("/"))}/${slug}` : slug;

// A path is taken when a category has it now or had it (it would redirect).
export const pathTaken = (categories: MockCategory[], path: string) =>
  categories.some((c) => c.id === path || c.formerIds?.includes(path));
