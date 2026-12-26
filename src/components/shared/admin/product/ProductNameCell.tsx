import Link from "next/link";

import { productEditorHref } from "@/lib/admin/products/editor-values";
import { fill } from "@/lib/text/fill";
import type { ProductNameCellProps } from "@/types/components/shared/admin-product";

// The name opens the editor; slug and SKU count below (what staff search and filter by).
export function ProductNameCell({ row, t }: ProductNameCellProps) {
  return (
    <div className="flex flex-col md:min-w-48">
      <Link
        href={productEditorHref(row.id)}
        className="font-semibold underline-offset-4 hover:underline focus-visible:underline"
      >
        {row.name}
      </Link>
      <span className="text-xs text-fg-muted">
        {row.slug} · {fill(t.skus, { count: String(row.skuCount) })}
      </span>
    </div>
  );
}
