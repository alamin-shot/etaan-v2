import { cacheTags } from "@/lib/cache/cache-tags";
import type { ItemChange, ItemKind } from "@/types/admin/items";

// Pages of the shop that a change to these things makes old.
export function itemTags(kind: ItemKind, { done }: ItemChange): string[] {
  const each = (tag: (id: string) => string) => done.map(({ id }) => tag(id));
  switch (kind) {
    case "products":
      return [
        cacheTags.listing(),
        cacheTags.productIndex(),
        cacheTags.sitemap(),
        cacheTags.home(),
        ...each(cacheTags.product),
        ...each(cacheTags.productSlug),
      ];
    case "collections":
    case "flash-sales":
      return [cacheTags.home(), cacheTags.listing()];
    case "pages":
      return [
        cacheTags.sitemap(),
        cacheTags.llms(),
        cacheTags.nav(),
        ...each(cacheTags.page),
      ];
    case "size-guides":
      return [cacheTags.sizeGuidePage(), ...each(cacheTags.sizeGuide)];
    default:
      return [];
  }
}
