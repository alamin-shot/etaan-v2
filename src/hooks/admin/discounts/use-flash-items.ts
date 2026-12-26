"use client";

import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";

import { DISCOUNT_LIMITS } from "@/constants/admin/discounts";
import { percentOff } from "@/lib/admin/discounts/flash-sale-form";
import type { AdminProductRow } from "@/types/api/admin/products";
import type { FlashSaleFormValues } from "@/types/forms/admin-discount";

// The products of a sale: add from the search, remove, or give all of them one percent off.
export function useFlashItems() {
  const { control, getValues, setValue, formState } =
    useFormContext<FlashSaleFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const [percent, setPercent] = useState("");
  const value = /^\d{1,2}$/.test(percent) ? Number(percent) : 0;
  const errors = formState.errors.items;
  return {
    items: fields,
    remove,
    error: errors?.message ?? errors?.root?.message,
    percent,
    setPercent,
    canApply:
      value >= 1 && value <= DISCOUNT_LIMITS.percentMax && fields.length > 0,
    chosen: fields.map(({ productId }) => productId),
    add: ({ id, name, price }: AdminProductRow) =>
      append({ productId: id, name, price: price.amount, salePrice: null }),
    applyPercent: () =>
      getValues("items").forEach((item, index) =>
        setValue(`items.${index}.salePrice`, percentOff(item.price, value), {
          shouldDirty: true,
          shouldValidate: true,
        }),
      ),
  };
}
