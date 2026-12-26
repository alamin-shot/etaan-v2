import type { MetadataRoute } from "next";

import { PRODUCTS_PER_SITEMAP, SITEMAP_IDS } from "@/constants/seo/sitemap";
import { categoryPaths } from "@/lib/catalog/category-paths";
import { sitemapEntries } from "@/lib/seo/sitemap/sitemap-entries";
import type { SitemapSource } from "@/types/seo/sitemap";

// The entries of one sitemap file (Part 5 §1). If the backend fails, the file is short until the
// next try.
export async function sitemapFile(
  id: string,
  source: SitemapSource,
): Promise<MetadataRoute.Sitemap> {
  if (id === SITEMAP_IDS.pages) {
    const pages = (await source.pages()) ?? [];
    return [
      ...sitemapEntries(""),
      ...sitemapEntries("/size-guide"),
      ...pages.flatMap(({ slug, updatedAt }) =>
        sitemapEntries(`/${slug}`, updatedAt),
      ),
    ];
  }
  if (id === SITEMAP_IDS.categories) {
    const [tree, collections] = await Promise.all([
      source.categories(),
      source.collections(),
    ]);
    return [
      ...categoryPaths(tree ?? []).map((path) => `/c/${path}` as const),
      ...(collections ?? []).map(({ id }) => `/collections/${id}` as const),
    ].flatMap((path) => sitemapEntries(path));
  }
  const start =
    Number(id.replace(SITEMAP_IDS.products, "")) * PRODUCTS_PER_SITEMAP;
  return ((await source.products()) ?? [])
    .slice(start, start + PRODUCTS_PER_SITEMAP)
    .flatMap(({ slug, updatedAt }) => sitemapEntries(`/p/${slug}`, updatedAt));
}
