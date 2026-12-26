import { QuickCell } from "./QuickCell";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { ProductCellProps } from "@/types/components/pages/admin-product-change-parts";

// The price, with the old one under it while the product is on sale.
export function ProductPrice({ row, quick }: ProductCellProps) {
  const price = (
    <span className="flex flex-col items-end">
      <span className="font-semibold text-accent tabular-nums">
        {row.priceText}
      </span>
      {row.compareAtPrice ? (
        <s className="text-xs text-fg-muted tabular-nums">
          {formatMoney(row.compareAtPrice.amount)}
        </s>
      ) : null}
    </span>
  );
  if (!quick || row.version === undefined) return price;
  return (
    <QuickCell
      label={`${fill(quick.t.price, { name: row.name })}: ${row.priceText}`}
      onOpen={() => quick.open(row, "price")}
    >
      {price}
    </QuickCell>
  );
}
