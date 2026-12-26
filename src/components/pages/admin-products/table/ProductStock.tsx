import { QuickCell } from "./QuickCell";
import { StockText } from "@/components/shared/admin/product/StockText";
import { fill } from "@/lib/text/fill";
import type { ProductStockCellProps } from "@/types/components/pages/admin-product-change-parts";

// "Low stock"; a press opens the numbers per colour and size.
export function ProductStock({ row, quick, t }: ProductStockCellProps) {
  const stock = <StockText stock={row.stock} t={t} />;
  if (!quick?.stock) return stock;
  return (
    <QuickCell
      label={`${fill(quick.t.stock, { name: row.name })}: ${t.stock[row.stock]}`}
      onOpen={() => quick.open(row, "stock")}
    >
      {stock}
    </QuickCell>
  );
}
