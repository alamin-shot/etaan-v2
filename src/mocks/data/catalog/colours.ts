import type { MockColour } from "@/types/mocks/catalog";

// Mock colour palette. No value imports: scripts/generate-mock-images.mjs reads this file directly.
export const MOCK_COLOURS: MockColour[] = [
  { code: "white", swatch: "#F4F4F2", name: "White" },
  { code: "black", swatch: "#1C1C1C", name: "Black" },
  { code: "navy", swatch: "#1F2A44", name: "Navy" },
  { code: "grey", swatch: "#8A8D91", name: "Grey" },
  { code: "beige", swatch: "#D8C8A8", name: "Beige" },
  { code: "olive", swatch: "#6B6B3A", name: "Olive" },
  { code: "maroon", swatch: "#6E1F2B", name: "Maroon" },
  { code: "sky", swatch: "#9CC3E0", name: "Sky blue" },
  { code: "pink", swatch: "#E9A9B8", name: "Pink" },
  { code: "mustard", swatch: "#C99A2E", name: "Mustard" },
  { code: "teal", swatch: "#2F7A78", name: "Teal" },
  { code: "brown", swatch: "#6A4A35", name: "Brown" },
];
