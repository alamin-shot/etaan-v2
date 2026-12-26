import type { ProductFormValues } from "@/types/forms/admin-product";
import type { EditorGaps } from "@/types/hooks/admin-product-guide";

// What a product still needs (D-330). Only a guide: the form's own check decides when saving.
// "save": it can't be saved without; "shop": nobody can see or buy it without.
export function editorGaps(
  values: ProductFormValues,
  stockEditable: boolean,
): EditorGaps {
  const live = values.status === "active" || values.publishAt.day !== "";
  const noPhoto =
    values.colours.length === 0 ||
    values.colours.some(
      (colour) => !values.photos.some((photo) => photo.colour === colour),
    );
  const noStock =
    stockEditable && values.stock.every((line) => Number(line.qty) === 0);
  return {
    save: [
      ...(values.name.trim().length < 2 ? (["name"] as const) : []),
      ...(values.description.trim() ? [] : (["description"] as const)),
      ...(values.productType ? [] : (["productType"] as const)),
      ...(values.categoryId ? [] : (["categoryId"] as const)),
      ...(values.colours.length ? [] : (["colours"] as const)),
      ...(values.sizes.length ? [] : (["sizes"] as const)),
      ...(values.price ? [] : (["price"] as const)),
      ...(live && noPhoto ? (["photos"] as const) : []),
    ],
    shop: [
      ...(!live && noPhoto ? (["photos"] as const) : []),
      ...(noStock ? (["stock"] as const) : []),
    ],
  };
}
