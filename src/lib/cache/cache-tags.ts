// Cache tag names from the Part 7 §9 tag map (D-153, D-213). Cached reads tag themselves with these;
// admin writes and POST /api/revalidate invalidate the same names.
export const cacheTags = {
  nav: () => "nav",
  announcement: () => "announcement",
  listing: () => "listing",
  categoryIndex: () => "category-index",
  productIndex: () => "product-index",
  category: (id: string) => `category:${id}`,
  facets: (categoryId: string) => `facets:${categoryId}`,
  product: (id: string) => `product:${id}`,
  productSlug: (slug: string) => `product-slug:${slug}`,
  price: (productId: string) => `price:${productId}`,
  stock: (productId: string) => `stock:${productId}`,
  home: () => "home",
  landing: (audience: string) => `landing:${audience}`,
  page: (slug: string) => `page:${slug}`,
  pageSeo: () => "page-seo",
  sizeGuide: (id: string) => `size-guide:${id}`,
  sizeGuidePage: () => "size-guide-page",
  settings: (section: string) => `settings:${section}`,
  sitemap: () => "sitemap",
  llms: () => "llms",
} as const;
