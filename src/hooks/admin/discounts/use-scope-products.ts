"use client";

import { useFieldArray, useFormContext } from "react-hook-form";

import type { AdminProductRow } from "@/types/api/admin/products";
import type { ScopeProductsForm } from "@/types/forms/admin-discount";

// The products a code works on: add from the search, remove.
export function useScopeProducts() {
  const { control, formState } = useFormContext<ScopeProductsForm>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "scope.products",
  });
  const errors = formState.errors.scope?.products;
  return {
    items: fields,
    chosen: fields.map(({ productId }) => productId),
    add: ({ id, name }: AdminProductRow) => append({ productId: id, name }),
    remove,
    error: errors?.message ?? errors?.root?.message,
  };
}
