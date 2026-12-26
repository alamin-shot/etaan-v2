import { OverviewList } from "./OverviewList";
import { productsHref } from "@/lib/admin/products/products-href";
import { fill } from "@/lib/text/fill";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

// Low stock (bar: what is left of the product's own limit, D-267).
export function LowStock({ overview, t }: OverviewSectionProps) {
  const text = t.overview;
  return (
    <OverviewList
      id="low-stock"
      heading={text.lowStockHeading}
      empty={text.emptyData}
      items={overview.lowStock.map((p) => ({
        id: p.id,
        name: p.name,
        // The name is "Oxford shirt · M"; the list finds the product by the part before the size.
        href: productsHref({ q: p.name.split(" · ")[0] }),
        detail: fill(text.stockLeft, { count: p.left }),
        percent: (p.left / p.threshold) * 100,
        tone: p.left * 2 <= p.threshold ? "danger" : "warning",
      }))}
    />
  );
}
