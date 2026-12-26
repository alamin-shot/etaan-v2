import { DensityToggle } from "./DensityToggle";
import { ListSummary } from "@/components/shared/admin/list";
import type { ProductsBarProps } from "@/types/components/pages/admin-products";

// How many products the filters show, and the row height.
export function ProductsBar({ t, ...pages }: ProductsBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <ListSummary {...pages} t={t.list} />
      <div className="max-md:hidden">
        <DensityToggle t={t.products} />
      </div>
    </div>
  );
}
