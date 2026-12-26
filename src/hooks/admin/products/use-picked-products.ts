"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { useFormList } from "@/hooks/admin/common/use-form-list";
import type { AdminProductRow } from "@/types/api/admin/products";
import type { ArrangeValues } from "@/types/forms/admin-arrange";

// The `products` of the surrounding form (a collection, a category) in their order; the search adds one at the end.
export function usePickedProducts() {
  const { control } = useFormContext<ArrangeValues>();
  const products = useWatch({ control, name: "products" });
  const list = useFormList("products");
  return {
    list,
    products,
    chosen: products.map(({ productId }) => productId),
    add: ({ id, name, price, image }: AdminProductRow) =>
      list.add({
        productId: id,
        name,
        price: price.amount,
        image: image?.src ?? null,
      }),
  };
}
