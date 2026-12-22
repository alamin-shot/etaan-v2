import "server-only";

import { getDictionary } from "@/lib/i18n/get-dictionary";
import { absoluteUrl } from "@/lib/seo/json-ld/absolute-url";
import { categoryTreeMemory } from "@/services/catalog/catalog-memory";
import { contentPagesMemory } from "@/services/content/content-pages-memory";
import type { LlmsLink } from "@/types/seo/llms";

// Links for llms.txt: top categories, the size guide and the content pages.
export async function listLlmsLinks(): Promise<LlmsLink[]> {
  const [tree, pages, product, content] = await Promise.all([
    categoryTreeMemory.current(),
    contentPagesMemory.current(),
    getDictionary("product"),
    getDictionary("content"),
  ]);
  return [
    ...(tree ?? []).map(({ name, href }) => ({
      title: name,
      url: absoluteUrl(href),
    })),
    {
      title: product.sizeGuide,
      url: absoluteUrl("/size-guide"),
      description: content.sizeGuideDescription,
    },
    ...(pages ?? []).map(({ title, slug, description }) => ({
      title,
      url: absoluteUrl(`/${slug}`),
      description,
    })),
  ];
}
