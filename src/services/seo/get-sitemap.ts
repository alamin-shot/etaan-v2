import "server-only";

import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import { sitemapFile } from "@/lib/seo/sitemap/sitemap-file";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";
import { getProductIndexCached } from "@/services/catalog/get-product-index-cached";
import { getContentPageCached } from "@/services/content/get-content-page-cached";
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
  pages: async () => {
    const pages = await Promise.all(
      CONTENT_PAGE_SLUGS.map((slug) => getContentPageCached(slug)),
    );
    return pages.flatMap((page) => (page.ok ? [page.data] : []));
  },
};

// The entries of one sitemap file for the staff SEO page, from the same builder as the public file.
export const getSitemap = (id: string) => sitemapFile(id, CACHED);
