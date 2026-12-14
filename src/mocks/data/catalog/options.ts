import type { MockOption } from "@/types/mocks/catalog";

// Facet options with labels in both languages (D-137).
export const MOCK_FITS: MockOption[] = [
  { code: "slim", name: { en: "Slim fit", bn: "স্লিম ফিট" } },
  { code: "regular", name: { en: "Regular fit", bn: "রেগুলার ফিট" } },
  { code: "relaxed", name: { en: "Relaxed fit", bn: "রিল্যাক্সড ফিট" } },
  { code: "oversized", name: { en: "Oversized fit", bn: "ওভারসাইজড ফিট" } },
];

export const MOCK_SEASONS: MockOption[] = [
  { code: "summer", name: { en: "Summer", bn: "গ্রীষ্ম" } },
  { code: "winter", name: { en: "Winter", bn: "শীত" } },
  { code: "eid", name: { en: "Eid", bn: "ঈদ" } },
  { code: "all_season", name: { en: "All season", bn: "সব ঋতু" } },
];

export const MOCK_PRODUCT_TYPES: MockOption[] = [
  { code: "shirt", name: { en: "Shirt", bn: "শার্ট" } },
  { code: "t-shirt", name: { en: "T-shirt", bn: "টি-শার্ট" } },
  { code: "polo", name: { en: "Polo", bn: "পোলো" } },
  { code: "panjabi", name: { en: "Panjabi", bn: "পাঞ্জাবি" } },
  { code: "top", name: { en: "Top", bn: "টপ" } },
  { code: "kurti", name: { en: "Kurti", bn: "কুর্তি" } },
  { code: "dress", name: { en: "Dress", bn: "ড্রেস" } },
  { code: "trousers", name: { en: "Trousers", bn: "ট্রাউজার" } },
  { code: "jeans", name: { en: "Jeans", bn: "জিন্স" } },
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
