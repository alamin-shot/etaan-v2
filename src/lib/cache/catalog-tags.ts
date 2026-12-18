import { cacheTags as tag } from "@/lib/cache/cache-tags";
import type { ProductTagSource } from "@/types/cache/catalog-tags";

// Which shop caches an admin catalogue change touches (plan 07 §9, plan 17 §4). Pure lists: the
// caller refreshes them with refreshTags (money, stock and "exists" tags at once, D-219).
const everywhere = [
  tag.listing(),
  tag.home(),
  tag.nav(),
  tag.sitemap(),
  tag.llms(),
];

// A product was created, edited, published, archived or deleted. `previousSlug` after a slug
// change, so the old address stops serving the old page.
export function productTags(product: ProductTagSource, previousSlug?: string) {
  return [
    tag.product(product.id),
    tag.productSlug(product.slug),
    ...(previousSlug && previousSlug !== product.slug
      ? [tag.productSlug(previousSlug)]
      : []),
    tag.price(product.id),
    tag.stock(product.id),
    tag.productIndex(),
    ...everywhere,
  ];
}

// Stock of one product changed: its availability and the cards that show "sold out".
export const stockTags = (productId: string) => [
  tag.stock(productId),
  tag.listing(),
];

// A category was created, renamed, moved, reordered or deleted.
export const categoryTags = (categoryId: string) => [
  tag.category(categoryId),
  tag.facets(categoryId),
  tag.categoryIndex(),
  ...everywhere,
];
