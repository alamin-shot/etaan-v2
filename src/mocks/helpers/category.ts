import type { MockCategory } from "@/types/mocks/catalog";

// Compact category builder for the seed files. Descriptions are clearly sample text.
export function category(
  id: string,
  kind: MockCategory["kind"],
  name: string,
  extra: Pick<MockCategory, "parentId" | "rule"> = {},
): MockCategory {
  return {
    id,
    kind,
    name,
    description: `Sample description for ${name}. The real text comes from the content team.`,
    ...extra,
  };
}

// New in, best sellers and sale for one audience (D-213: collections are rules).
export function collections(audience: string): MockCategory[] {
  const parentId = audience;
  return [
    category(`${audience}/new`, "collection", "New in", {
      parentId,
      rule: "new",
    }),
    category(`${audience}/best-sellers`, "collection", "Best sellers", {
      parentId,
      rule: "best_sellers",
    }),
    category(`${audience}/sale`, "collection", "Sale", {
      parentId,
      rule: "sale",
    }),
  ];
}
