import type { MockOption } from "@/types/mocks/catalog";

// Facet options with labels in both languages (D-137).
export const MOCK_FITS: MockOption[] = [
  { code: "slim", name: "Slim fit" },
  { code: "regular", name: "Regular fit" },
  { code: "relaxed", name: "Relaxed fit" },
  { code: "oversized", name: "Oversized fit" },
];

export const MOCK_SEASONS: MockOption[] = [
  { code: "summer", name: "Summer" },
  { code: "winter", name: "Winter" },
  { code: "eid", name: "Eid" },
  { code: "all_season", name: "All season" },
];

export const MOCK_PRODUCT_TYPES: MockOption[] = [
  { code: "shirt", name: "Shirt" },
  { code: "t-shirt", name: "T-shirt" },
  { code: "polo", name: "Polo" },
  { code: "panjabi", name: "Panjabi" },
  { code: "top", name: "Top" },
  { code: "kurti", name: "Kurti" },
  { code: "dress", name: "Dress" },
  { code: "trousers", name: "Trousers" },
  { code: "jeans", name: "Jeans" },
];

// Size sets; their guides: helpers/size-guide-id.ts.
export const MOCK_SIZE_SETS: Record<string, string[]> = {
  "men-tops": ["S", "M", "L", "XL", "XXL"],
  "men-bottoms": ["30", "32", "34", "36", "38"],
  "women-tops": ["XS", "S", "M", "L", "XL"],
  "women-bottoms": ["26", "28", "30", "32", "34"],
  kids: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
  baby: ["0-3M", "3-6M", "6-12M", "12-18M", "18-24M"],
};
