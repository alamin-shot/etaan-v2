"use client";

import { ProductPicker } from "./ProductPicker";
import { Button } from "@/components/ui/button";
import { useSkuPicker } from "@/hooks/admin/products/use-sku-picker";
import { fill } from "@/lib/text/fill";
import type { SkuPickerProps } from "@/types/components/shared/admin-product";

// Search a product, then click its colours and sizes. Each button says how many are in stock.
export function SkuPicker(props: SkuPickerProps) {
  const { onPick, onPickAll, t } = props;
  const { product, open, loading, choices, isChosen } = useSkuPicker(props);
  return (
    <div className="flex flex-col gap-3">
      <ProductPicker chosen={[]} onPick={open} t={t} />
      {product ? (
        <div className="flex flex-col gap-2 rounded-control border border-border p-3">
          <p className="text-sm font-medium">
            {fill(t.sizes, { name: product.name })}
          </p>
          {loading || !choices.length ? (
            <p role="status" className="text-sm text-fg-muted">
              {loading ? t.loading : t.noSizes}
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {onPickAll ? (
                <Button
                  type="button"
                  size="sm"
                  disabled={choices.every(({ skuId }) => isChosen(skuId))}
                  onClick={() => onPickAll(choices)}
                >
                  {t.addAll}
                </Button>
              ) : null}
              {choices.map((choice) => (
                <Button
                  key={choice.skuId}
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={isChosen(choice.skuId)}
                  aria-label={fill(t.addOption, {
                    name: choice.name,
                    option: choice.options,
                  })}
                  onClick={() => onPick(choice)}
                >
                  {fill(t.left, {
                    option: choice.options,
                    count: choice.stock,
                  })}
                </Button>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
