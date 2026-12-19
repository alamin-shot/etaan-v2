import { TextField } from "@/components/shared/form";
import { skuId } from "@/lib/catalog/sku-id";
import { fill } from "@/lib/text/fill";
import type { StockCellProps } from "@/types/components/pages/admin-product-variants";

// One SKU: its id and stock. Not saved yet (index -1) → 0, set after saving (L2, D-267).
export function StockCell({
  productId,
  colour,
  size,
  index,
  t,
}: StockCellProps) {
  const f = t.fields;
  return (
    <div className="flex min-w-24 flex-col gap-1">
      {index >= 0 ? (
        <TextField
          name={`stock.${index}.qty`}
          label={fill(f.stockCell, { colour: colour.label, size })}
          hideLabel
          inputMode="numeric"
          autoComplete="off"
        />
      ) : (
        <span className="py-1 text-fg-muted">0</span>
      )}
      <span className="font-mono text-xs text-fg-muted">
        {productId && index >= 0
          ? skuId(productId, colour.value, size)
          : f.skuPending}
      </span>
    </div>
  );
}
