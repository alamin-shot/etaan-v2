import "server-only";

import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import { sitemapFile } from "@/lib/seo/sitemap/sitemap-file";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";
import { getCollectionsCached } from "@/services/catalog/get-collections-cached";
import { getProductIndexCached } from "@/services/catalog/get-product-index-cached";
import { getContentPageCached } from "@/services/content/get-content-page-cached";
import { getOwnPagesCached } from "@/services/content/get-own-pages-cached";
import type { SitemapSource } from "@/types/seo/sitemap";

const CACHED: SitemapSource = {
  products: async () => {
    const index = await getProductIndexCached();
    return index.ok ? index.data : null;
  },
  categories: async () => {
    const tree = await getCategoryTreeCached();
    return tree.ok ? tree.data : null;
  },
  collections: async () => {
    const all = await getCollectionsCached();
    return all.ok ? all.data : null;
  },
  pages: async () => {
    const own = await getOwnPagesCached();
    const pages = await Promise.all(
      [
        ...CONTENT_PAGE_SLUGS,
        ...(own.ok ? own.data : []).map(({ slug }) => slug),
      ].map((slug) => getContentPageCached(slug)),
    );
    return pages.flatMap((page) => (page.ok ? [page.data] : []));
  },
};

// The entries of one sitemap file for the staff SEO page, from the same builder as the public file.
export const getSitemap = (id: string) => sitemapFile(id, CACHED);
