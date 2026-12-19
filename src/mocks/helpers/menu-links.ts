import { findCategory } from "@/mocks/helpers/find-category";
import type { MockCategory } from "@/types/mocks/catalog";

const link = (category: MockCategory) => ({
  label: category.name,
  href: `/c/${category.id}` as const,
});

// The menu from the categories (L3, D-268): an audience's shop categories (under its groups) in
// staff order, hidden ones left out.
export const clothingLinks = (categories: MockCategory[], audience: string) =>
  categories
    .filter((c) => {
      const parent = findCategory(categories, c.parentId ?? "");
      return (
        c.kind === "category" &&
        !c.hidden &&
        parent?.kind === "group" &&
        parent.parentId === audience
      );
    })
    .map(link);

// Categories straight under the audience (Juniors' Boys, Girls, Baby), hidden ones left out.
export const ageGroupLinks = (categories: MockCategory[], audience: string) =>
  categories
    .filter(
      (c) => c.kind === "category" && !c.hidden && c.parentId === audience,
    )
    .map(link);
