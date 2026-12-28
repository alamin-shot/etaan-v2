"use client";

import { useState } from "react";
import { useFormContext } from "react-hook-form";

import { DISCOUNT_LIMITS } from "@/constants/admin/discounts";
import { fill } from "@/lib/text/fill";
import type {
  DiscountsText,
  FlashSaleFormValues,
} from "@/types/forms/admin-discount";

const service = () => import("@/services/admin/flash-sales");

// Every product of a category goes into the sale, without the ones already in it (plan 27 §2).
export function useAddCategory(t: DiscountsText["sales"]["items"]) {
  const { getValues, setValue } = useFormContext<FlashSaleFormValues>();
  const [category, setCategory] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  return {
    category,
    setCategory,
    busy,
    message,
    add: async () => {
      setBusy(true);
      const result = await (await service()).getSaleProducts(category);
      setBusy(false);
      if (!result.ok) return setMessage(t.categoryFailed);
      const { items, total } = result.data;
      const now = getValues("items");
      const fresh = items
        .filter((one) => !now.some((i) => i.productId === one.productId))
        .map(({ productId, name, price }) => ({
          productId,
          name,
          price: price.amount,
          salePrice: null,
        }));
      const all = [...now, ...fresh].slice(0, DISCOUNT_LIMITS.items);
      setValue("items", all, { shouldDirty: true });
      const cut =
        total > items.length || all.length < now.length + fresh.length;
      setMessage(
        cut
          ? fill(t.tooMany, { total })
          : fill(t.added, { count: fresh.length }),
      );
    },
  };
}
