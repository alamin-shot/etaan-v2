"use client";

import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";

import { stockChanges } from "@/lib/admin/products/stock-changes";
import { stockFormLines } from "@/lib/admin/products/editor-values";
import type {
  ProductEditorText,
  ProductFormValues,
} from "@/types/forms/admin-product";
import type { StockSaveResult } from "@/types/hooks/admin-product-stock";

const service = () => import("@/services/admin/products");

// Saves the changed stock cells as a checked set (L2, D-267). An order that moved a number
// first → the "stock changed" message and Reload; nothing is saved.
export function useStockSave(
  form: UseFormReturn<ProductFormValues>,
  t: ProductEditorText,
) {
  const [stale, setStale] = useState(false);
  return {
    stale,
    save: async (
      productId: string,
      values: ProductFormValues,
    ): Promise<StockSaveResult> => {
      const changes = stockChanges(
        values.stock,
        form.formState.defaultValues?.stock,
        values.colours,
        values.sizes,
      );
      if (changes.length === 0) return { ok: true, stock: null };
      const result = await (
        await service()
      ).updateStock(productId, {
        changes,
      });
      if (result.ok)
        return { ok: true, stock: stockFormLines(result.data.stock) };
      if (result.error.code === "STOCK_CHANGED") setStale(true);
      else form.setError("root", { message: t.errors.failed });
      return { ok: false };
    },
  };
}
