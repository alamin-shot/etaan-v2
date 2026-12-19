import type { MockCategory } from "@/types/mocks/catalog";

// Category lookups over the loaded catalogue (A2: the admin can edit categories).
export function findCategory(categories: MockCategory[], id: string) {
  return categories.find((category) => category.id === id);
}

export function childrenOf(categories: MockCategory[], id: string) {
  return categories.filter((category) => category.parentId === id);
}

// CategorySummary in one language; the id is the path ("men/shirts").
export function toCategorySummary(category: MockCategory) {
  const path = category.id.split("/");
  return {
    id: category.id,
    slug: path.at(-1) ?? category.id,
    path,
    name: category.name,
    kind: category.kind,
    href: `/c/${category.id}` as const,
    ...(category.formerIds?.length && { formerPaths: category.formerIds }),
  };
}

// Audience → … → this category, as links.
export function breadcrumbsOf(
  categories: MockCategory[],
  category: MockCategory,
) {
  const chain: MockCategory[] = [];
  for (let node: MockCategory | undefined = category; node;) {
    chain.unshift(node);
    node = node.parentId ? findCategory(categories, node.parentId) : undefined;
  }
  return chain.map((node) => ({
    label: node.name,
    href: `/c/${node.id}` as const,
  }));
}
