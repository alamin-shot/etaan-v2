import "server-only";

import type { MetadataRoute } from "next";
import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import { DEFAULT_LOCALE } from "@/constants/locales";
import { PRODUCTS_PER_SITEMAP, SITEMAP_IDS } from "@/constants/seo/sitemap";
import { categoryPaths } from "@/lib/catalog/category-paths";
import { sitemapEntries } from "@/lib/seo/sitemap/sitemap-entries";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";
import { getProductIndexCached } from "@/services/catalog/get-product-index-cached";
import { getContentPageCached } from "@/services/content/get-content-page-cached";

async function pageEntries() {
  const content = await Promise.all(
    CONTENT_PAGE_SLUGS.map(async (slug) => {
      const page = await getContentPageCached(slug, DEFAULT_LOCALE);
      return page.ok ? sitemapEntries(`/${slug}`, page.data.updatedAt) : [];
    }),
  );
  return [
    ...sitemapEntries(""),
    ...sitemapEntries("/size-guide"),
    ...content.flat(),
  ];
}

async function categoryEntries() {
  const tree = await getCategoryTreeCached(DEFAULT_LOCALE);
  if (!tree.ok) return [];
  return categoryPaths(tree.data).flatMap((path) =>
    sitemapEntries(`/c/${path}`),
  );
}

async function productEntries(file: number) {
  const index = await getProductIndexCached();
  if (!index.ok) return [];
  const start = file * PRODUCTS_PER_SITEMAP;
  return index.data
    .slice(start, start + PRODUCTS_PER_SITEMAP)
    .flatMap(({ slug, updatedAt }) => sitemapEntries(`/p/${slug}`, updatedAt));
}

// The entries of one sitemap file. If the backend fails, the file is short until the next try.
export async function getSitemap(id: string): Promise<MetadataRoute.Sitemap> {
  if (id === SITEMAP_IDS.pages) return pageEntries();
  if (id === SITEMAP_IDS.categories) return categoryEntries();
  return productEntries(Number(id.replace(SITEMAP_IDS.products, "")));
}
