import { MOCK_CATEGORIES } from "@/mocks/data/catalog/categories";
import type { Locale } from "@/types/i18n/locale";
import type { MockCategory } from "@/types/mocks/catalog";

const BY_ID = new Map(
  MOCK_CATEGORIES.map((category) => [category.id, category]),
);

export function findCategory(id: string) {
  return BY_ID.get(id);
}

export function childrenOf(id: string) {
  return MOCK_CATEGORIES.filter((category) => category.parentId === id);
}

// CategorySummary in one language; the id is the path ("men/shirts").
export function toCategorySummary(category: MockCategory, locale: Locale) {
  const path = category.id.split("/");
  return {
    id: category.id,
    slug: path.at(-1) ?? category.id,
    path,
    name: category.name[locale],
    kind: category.kind,
    href: `/c/${category.id}` as const,
  };
}

// Audience → … → this category, as links.
export function breadcrumbsOf(category: MockCategory, locale: Locale) {
  const chain: MockCategory[] = [];
  for (let node: MockCategory | undefined = category; node;) {
    chain.unshift(node);
    node = node.parentId ? BY_ID.get(node.parentId) : undefined;
  }
  return chain.map((node) => ({
    label: node.name[locale],
    href: `/c/${node.id}` as const,
  }));
}
