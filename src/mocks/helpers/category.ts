import type { MockCategory } from "@/types/mocks/catalog";

// Compact category builder for the seed files. Descriptions are clearly sample text.
export function category(
  id: string,
  kind: MockCategory["kind"],
  en: string,
  bn: string,
  extra: Pick<MockCategory, "parentId" | "rule"> = {},
): MockCategory {
  return {
    id,
    kind,
    name: { en, bn },
    description: {
      en: `Sample description for ${en}. The real text comes from the content team.`,
      bn: `${bn}-এর নমুনা বিবরণ। আসল লেখা কনটেন্ট টিম দেবে।`,
    },
    ...extra,
  };
}

// New in, best sellers and sale for one audience (D-213: collections are rules).
export function collections(
  audience: string,
  bnPrefix: string,
): MockCategory[] {
  const parentId = audience;
  return [
    category(
      `${audience}/new`,
      "collection",
      "New in",
      `${bnPrefix} নতুন এসেছে`,
      {
        parentId,
        rule: "new",
      },
    ),
    category(
      `${audience}/best-sellers`,
      "collection",
      "Best sellers",
      "সবচেয়ে বেশি বিক্রি",
      {
        parentId,
        rule: "best_sellers",
      },
    ),
    category(`${audience}/sale`, "collection", "Sale", `${bnPrefix} সেল`, {
      parentId,
      rule: "sale",
    }),
  ];
}
