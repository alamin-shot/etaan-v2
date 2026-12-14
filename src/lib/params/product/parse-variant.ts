import type { VariantOptions, VariantSelection } from "@/types/params/product";

// ?colour=&size= of a product page (§13.2). Unknown values fall back: first colour, no size.
export function parseVariant(
  search: URLSearchParams,
  { colours, sizes }: VariantOptions,
): VariantSelection {
  const colour = search.get("colour");
  const size = search.get("size");
  return {
    colour:
      colours.find((item) => item.code === colour)?.code ??
      colours[0]?.code ??
      "",
    size: sizes.find((item) => item.code === size)?.code,
  };
}
