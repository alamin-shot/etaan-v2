import type { ContentPage } from "@/types/api/content";
import type {
  CategoryTree,
  ProductIndex,
  ShopCollection,
} from "@/types/api/catalog";

// Where a sitemap file gets its data; null = it can't be loaded now. The public files read the
// server's memory (proxy.ts), the staff SEO page reads Next.js's cache.
export type SitemapSource = {
  products: () => Promise<ProductIndex | null>;
  categories: () => Promise<CategoryTree | null>;
  collections: () => Promise<readonly ShopCollection[] | null>;
  pages: () => Promise<readonly ContentPage[] | null>;
};
