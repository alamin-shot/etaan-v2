// One sitemap file per type; products are split into files of this many (Part 5 §1).
export const PRODUCTS_PER_SITEMAP = 5000;

export const SITEMAP_IDS = {
  pages: "pages",
  categories: "categories",
  products: "products-",
} as const;
