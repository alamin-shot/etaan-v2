import { ProductPrice } from "./ProductPrice";
import { ProductStock } from "./ProductStock";
import { ProductNameCell } from "@/components/shared/admin/product/ProductNameCell";
import { ProductThumb } from "@/components/shared/admin/product/ProductThumb";
import { RowActions } from "@/components/pages/admin-products/actions/RowActions";
import { StatusBadge } from "@/components/shared/admin/list/StatusBadge";
import type { ProductRowCardProps } from "@/types/components/pages/admin-products";

// One product on a phone (D-310): photo, name, price, status, stock, category and its actions.
export function ProductRowCard({
  row,
  products: t,
  status,
  actions,
  quick,
}: ProductRowCardProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-3">
        <ProductThumb row={row} />
        <div className="min-w-0 flex-1 break-words">
          <ProductNameCell row={row} t={t} />
        </div>
        <ProductPrice row={row} quick={quick} />
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <StatusBadge status={row.status} label={status[row.status]} />
        <ProductStock row={row} quick={quick} t={t} />
        <span className="text-fg-muted">{row.category.name}</span>
        {actions ? (
          <div className="ms-auto">
            <RowActions row={row} actions={actions} t={t.rowActions} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
