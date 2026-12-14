import type { AudienceId } from "@/types/api/content";
import type { CATEGORY_KINDS } from "@/constants/catalog/product-flags";
import type { MeasurePoint, SizeDiagram } from "@/types/catalog/size-guide";
import type { LocalizedText } from "@/types/mocks/handler";

// Seed data shapes for the mock catalogue only (never used by the app).

export type MockCategory = {
  id: string; // "men/shirts"; also the path joined by "/"
  kind: (typeof CATEGORY_KINDS)[number];
  name: LocalizedText;
  description: LocalizedText;
  parentId?: string;
  // Collections are rules, not product lists (D-213).
  rule?: "new" | "best_sellers" | "sale";
};

export type MockOption = { code: string; name: LocalizedText };

export type MockColour = MockOption & { swatch: string };

// One row of a seed file; the builder adds ids, images, sizes, stock and text.
export type MockProductSeed = {
  slug: string;
  name: LocalizedText;
  price: number; // whole Taka; stored ×100 as poisha
  colours: [string, string, string];
  fit?: string;
  season?: string;
  compareAt?: number; // whole Taka, a regular markdown
  flashPrice?: number; // whole Taka while a flash sale runs
  extraCategories?: string[]; // e.g. Juniors age groups
  soldOut?: boolean; // every size out of stock
};

export type MockProductGroup = {
  category: string; // leaf category id
  productType: string;
  sizeSet: string;
  // "slug|name en|name bn|price|colour,colour,colour|fit|season|flag flag": see parse-seed.ts.
  rows: string[];
};

export type MockProduct = Omit<
  MockProductSeed,
  "price" | "compareAt" | "flashPrice"
> & {
  id: string;
  audience: AudienceId;
  categories: string[];
  productType: string;
  sizeSet: string;
  sizes: string[];
  price: number; // poisha
  compareAtPrice?: number; // poisha
  flashPrice?: number; // poisha
  publishedAt: string;
  salesRank: number;
};

// A product as a listing sees it at a given time: the price after any running flash sale.
export type MockPricedProduct = MockProduct & {
  currentPrice: number;
  currentCompareAt?: number;
  flashSaleId?: string;
  inStock: boolean;
};

export type MockProductCompare = (
  a: MockPricedProduct,
  b: MockPricedProduct,
) => number;

export type MockMeasurement = { label: LocalizedText; howTo: LocalizedText };

export type MockSizeGuide = {
  id: string;
  title: LocalizedText;
  diagram: SizeDiagram;
  points: MeasurePoint[]; // in letter order A, B, C…
  sizes: Record<string, number[]>; // size code → cm per point
};

export type MockContentPage = {
  slug: string;
  title: LocalizedText;
  faq?: boolean;
};
