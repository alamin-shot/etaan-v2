import type { AudienceId } from "@/types/api/content";
import type { ProductStatus } from "@/types/catalog/product-status";
import type { MockPhoto } from "@/types/mocks/media";

// Seed data shapes for the mock catalogue only (never used by the app).
import type { MockCategory } from "@/types/mocks/category";

export type { MockCategory };

export type MockOption = { code: string; name: string };

export type MockColour = MockOption & { swatch: string };

// One row of a seed file; the builder adds ids, images, sizes, stock and text.
export type MockProductSeed = {
  slug: string;
  name: string;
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
  // "slug|name|price|colour,colour,colour|fit|season|flag flag": see parse-seed.ts.
  rows: string[];
};

export type MockProduct = Omit<
  MockProductSeed,
  "price" | "compareAt" | "flashPrice" | "colours"
> & {
  id: string;
  colours: string[]; // 1–6 palette codes; the first is the main photo (D-262)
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
  status: ProductStatus;
  version: number; // +1 on every admin save (stale-edit check, D-257)
  updatedAt?: string; // last admin save; the seed uses publishedAt
  // Admin edits (D-262): own copy and SEO text (else the sample copy / name), slugs it had while
  // published (308 to the current one), and "created in the admin, never published".
  description?: string;
  seoTitle?: string;
  seoDescription?: string;
  formerSlugs?: string[];
  neverPublished?: boolean;
  // Photos in shop order (L1, D-264); none = the generated seed photos.
  photos?: MockPhoto[];
  stock?: Record<string, number>; // per "colour|size"; missing = the seed formula
  lowStockThreshold?: number; // "low" at or below it; default STOCK_LIMITS (L2)
};

// The catalogue a handler reads (A2): seed + the admin overlay from the mock store.
// `all` includes drafts and archived products; `products` is what the shop shows.
export type MockCatalog = {
  all: MockProduct[];
  products: MockProduct[];
  categories: MockCategory[];
  // Rule collections over `products` (D-213), worked out once per load.
  newIds: ReadonlySet<string>;
  bestSellerIds: ReadonlySet<string>;
};

// SKU id → quantity, as the admin saves it (A2).
export type MockStockOverlay = Record<string, number>;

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
