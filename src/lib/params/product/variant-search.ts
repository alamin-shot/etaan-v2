import type { VariantSelection } from "@/types/params/product";

// The current query with this colour and size written in; every other param is kept.
export function variantSearch(search: string, selection: VariantSelection) {
  const params = new URLSearchParams(search);
  params.set("colour", selection.colour);
  if (selection.size) params.set("size", selection.size);
  else params.delete("size");
  return `?${params}`;
}
