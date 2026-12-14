import "server-only";

import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import { absoluteUrl } from "@/lib/seo/json-ld/absolute-url";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";
import { getContentPageCached } from "@/services/content/get-content-page-cached";
import type { LlmsLink } from "@/types/seo/llms";

// English links for llms.txt: top categories, the size guide and the content pages.
export async function listLlmsLinks(): Promise<LlmsLink[]> {
  const [tree, product, content, pages] = await Promise.all([
    getCategoryTreeCached("en"),
    getDictionary("en", "product"),
    getDictionary("en", "content"),
    Promise.all(
      CONTENT_PAGE_SLUGS.map((slug) => getContentPageCached(slug, "en")),
    ),
  ]);
  return [
    ...(tree.ok ? tree.data : []).map(({ name, href }) => ({
      title: name,
      url: absoluteUrl(`/en${href}`),
    })),
    {
      title: product.sizeGuide,
      url: absoluteUrl("/en/size-guide"),
      description: content.sizeGuideDescription,
    },
    ...pages.flatMap((page) =>
      page.ok
        ? {
            title: page.data.title,
            url: absoluteUrl(`/en/${page.data.slug}`),
            description: page.data.description,
          }
        : [],
    ),
  ];
}
