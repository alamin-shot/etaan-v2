import { cn } from "@/lib/cn";
import type { StockTextProps } from "@/types/components/shared/admin-product";

const STOCK_CLASS = {
  in_stock: undefined,
  low: "font-medium text-warning",
  out: "font-medium text-danger",
};

// "Low stock": the words say it, the colour helps.
export function StockText({ stock, t }: StockTextProps) {
  return (
    <span className={cn("whitespace-nowrap", STOCK_CLASS[stock])}>
      {t.stock[stock]}
    </span>
  );
}
