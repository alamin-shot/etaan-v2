import { sizeSetFor, sizesOf } from "@/mocks/admin/products/size-set";
import { MOCK_COLOURS } from "@/mocks/data/catalog/colours";
import {
  MOCK_FITS,
  MOCK_PRODUCT_TYPES,
  MOCK_SEASONS,
} from "@/mocks/data/catalog/options";
import { isAudience } from "@/lib/catalog/is-audience";
import type { ProductEditable } from "@/types/api/admin/products";
import type {
  MockCategory,
  MockOption,
  MockProduct,
} from "@/types/mocks/catalog";
import type { MockPhoto } from "@/types/mocks/media";

const known = (list: readonly MockOption[], code: string | null) =>
  code === null || list.some((item) => item.code === code);

// Checks the editor's choices against the catalogue (D-262) → the field that is wrong, or null.
export function invalidField(
  input: ProductEditable,
  categories: MockCategory[],
): string | null {
  const audience = input.categoryId.split("/")[0] ?? "";
  const sizeSet = sizeSetFor(categories, input.categoryId, input.ageGroup);
  if (!sizeSet || !isAudience(audience)) return "categoryId";
  if (input.ageGroup && audience !== "juniors") return "ageGroup";
  if (!known(MOCK_PRODUCT_TYPES, input.productType)) return "productType";
  if (!known(MOCK_FITS, input.fit)) return "fit";
  if (!known(MOCK_SEASONS, input.season)) return "season";
  if (
    !input.colours.every((code) => MOCK_COLOURS.some((c) => c.code === code))
  ) {
    return "colours";
  }
  const allowed = sizesOf(sizeSet);
  return input.sizes.every((size) => allowed.includes(size)) ? null : "sizes";
}

// Another product already uses this address, now or as a former slug (it would redirect).
export const slugTaken = (all: MockProduct[], slug: string, selfId?: string) =>
  all.some(
    (p) =>
      p.id !== selfId && (p.slug === slug || p.formerSlugs?.includes(slug)),
  );

// The editor's fields (photos already resolved) onto a product. Sizes keep the size set's order; empty SEO text = none.
export function applyEditable(
  base: MockProduct,
  input: ProductEditable,
  photos: MockPhoto[],
  categories: MockCategory[],
): MockProduct {
  const sizeSet =
    sizeSetFor(categories, input.categoryId, input.ageGroup) ?? base.sizeSet;
  const audience = input.categoryId.split("/")[0] ?? "";
  return {
    ...base,
    name: input.name,
    slug: input.slug,
    description: input.description,
    audience: isAudience(audience) ? audience : base.audience,
    categories: [input.categoryId, ...(input.ageGroup ? [input.ageGroup] : [])],
    productType: input.productType,
    fit: input.fit ?? undefined,
    season: input.season ?? undefined,
    status: input.status,
    colours: input.colours,
    sizeSet,
    sizes: sizesOf(sizeSet).filter((size) => input.sizes.includes(size)),
    price: input.price,
    compareAtPrice: input.compareAtPrice ?? undefined,
    seoTitle: input.seoTitle || undefined,
    seoDescription: input.seoDescription || undefined,
    photos,
    lowStockThreshold: input.lowStockThreshold,
  };
}
