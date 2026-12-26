import "server-only";

import { seoFile } from "@/lib/api-handlers/seo/seo-file";
import { sitemapFile } from "@/lib/seo/sitemap/sitemap-file";
import { sitemapFileXml } from "@/lib/seo/sitemap/sitemap-file-xml";
import { sitemapIds } from "@/lib/seo/sitemap/sitemap-ids";
import { sitemapIndexXml } from "@/lib/seo/sitemap/sitemap-index-xml";
import {
  categoryTreeMemory,
  productIndexMemory,
} from "@/services/catalog/catalog-memory";
import { collectionsMemory } from "@/services/catalog/collections-memory";
import { contentPagesMemory } from "@/services/content/content-pages-memory";
import type { SitemapSource } from "@/types/seo/sitemap";

const MEMORY: SitemapSource = {
  products: productIndexMemory.current,
  categories: categoryTreeMemory.current,
  collections: collectionsMemory.current,
  pages: contentPagesMemory.current,
};

const currentIds = async () =>
  sitemapIds((await productIndexMemory.current())?.length ?? 0);

// /sitemap.xml: the list of the sitemap files.
export const sitemapIndex = async () =>
  seoFile(sitemapIndexXml(await currentIds()), "application/xml");

// /sitemaps/sitemap/<id>.xml: one file; null for a file that isn't in the list (404).
export async function oneSitemap(file: string) {
  const id = (await currentIds()).find((known) => `${known}.xml` === file);
  if (!id) return null;
  return seoFile(
    sitemapFileXml(await sitemapFile(id, MEMORY)),
    "application/xml",
  );
}
