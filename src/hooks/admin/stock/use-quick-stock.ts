"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { stockFormLines } from "@/lib/admin/products/editor-values";
import { stockChanges } from "@/lib/admin/products/stock-changes";
import { loadStockFormSchema } from "@/lib/admin/schema-loaders";
import type {
  LoadedStock,
  QuickStockInput,
  QuickStockState,
  StockFormValues,
} from "@/types/hooks/admin-stock";

const service = () => import("@/services/admin/products");

// The quick stock editor (plan 24 C): the product's numbers are loaded when it opens; only changed
// ones are saved, each with the number staff saw, so an order in between is never overwritten.
export function useQuickStock({
  id,
  colours,
  onClose,
  t,
}: QuickStockInput): QuickStockState {
  const router = useRouter();
  const [product, setProduct] = useState<LoadedStock | null>(null);
  const [error, setError] = useState<string | null>(null);
  const form = useForm<StockFormValues>({
    resolver: useLazyZodResolver(loadStockFormSchema, t.errors),
    defaultValues: { stock: [] },
  });
  const { reset } = form;
  const load = useCallback(
    () =>
      service()
        .then(({ getProduct }) => getProduct(id))
        .then((result) => {
          if (!result.ok) return setError(t.loadFailed);
          setError(null);
          reset({ stock: stockFormLines(result.data.stock) });
          setProduct(result.data);
        }),
    [id, reset, t.loadFailed],
  );
  useEffect(() => {
    void load();
  }, [load]);
  return {
    form,
    error,
    saving: form.formState.isSubmitting,
    load: () => void load(),
    grid: product && {
      colours: product.colours.map(
        (code) =>
          colours.find(({ value }) => value === code) ?? {
            value: code,
            label: code,
          },
      ),
      sizes: product.sizes,
      stockIndex: (colour, size) =>
        product.stock.findIndex(
          (line) => line.colour === colour && line.size === size,
        ),
    },
    onSubmit: async ({ stock }) => {
      if (!product) return;
      const loaded = stockFormLines(product.stock);
      const { colours: codes, sizes } = product;
      const changes = stockChanges(stock, loaded, codes, sizes);
      if (changes.length === 0) return onClose();
      const result = await (await service()).updateStock(id, { changes });
      if (!result.ok) {
        const moved = result.error.code === "STOCK_CHANGED";
        return setError(moved ? t.errors.stockChanged : t.ui.editor.failed);
      }
      onClose();
      router.refresh();
    },
  };
}
