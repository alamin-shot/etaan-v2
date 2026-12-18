import { fill } from "@/lib/text/fill";
import type { ProductNameCellProps } from "@/types/components/pages/admin-products";

// Name, then slug and SKU count in small text (what staff search and filter by).
export function ProductNameCell({ row, t }: ProductNameCellProps) {
  return (
    <div className="flex min-w-48 flex-col">
      <span className="font-medium">{row.name}</span>
      <span className="text-xs text-fg-muted">
        {row.slug} · {fill(t.skus, { count: String(row.skuCount) })}
      </span>
    </div>
  );
}
