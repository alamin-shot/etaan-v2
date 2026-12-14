import type { MockColour } from "@/types/mocks/catalog";

// Mock colour palette. No value imports: scripts/generate-mock-images.mjs reads this file directly.
export const MOCK_COLOURS: MockColour[] = [
  { code: "white", swatch: "#F4F4F2", name: { en: "White", bn: "সাদা" } },
  { code: "black", swatch: "#1C1C1C", name: { en: "Black", bn: "কালো" } },
  { code: "navy", swatch: "#1F2A44", name: { en: "Navy", bn: "নেভি" } },
  { code: "grey", swatch: "#8A8D91", name: { en: "Grey", bn: "ধূসর" } },
  { code: "beige", swatch: "#D8C8A8", name: { en: "Beige", bn: "বেইজ" } },
  { code: "olive", swatch: "#6B6B3A", name: { en: "Olive", bn: "জলপাই" } },
  { code: "maroon", swatch: "#6E1F2B", name: { en: "Maroon", bn: "মেরুন" } },
  { code: "sky", swatch: "#9CC3E0", name: { en: "Sky blue", bn: "আকাশি" } },
  { code: "pink", swatch: "#E9A9B8", name: { en: "Pink", bn: "গোলাপি" } },
  { code: "mustard", swatch: "#C99A2E", name: { en: "Mustard", bn: "সরিষা" } },
  { code: "teal", swatch: "#2F7A78", name: { en: "Teal", bn: "টিল" } },
  { code: "brown", swatch: "#6A4A35", name: { en: "Brown", bn: "বাদামি" } },
];
