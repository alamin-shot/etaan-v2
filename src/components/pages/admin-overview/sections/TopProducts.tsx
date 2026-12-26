import { OverviewList } from "./OverviewList";
import { productEditorHref } from "@/lib/admin/products/editor-values";
import { fill } from "@/lib/text/fill";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

// Top products (bar: share of the best seller).
export function TopProducts({ overview, t }: OverviewSectionProps) {
  const text = t.overview;
  const best = Math.max(1, ...overview.topProducts.map((p) => p.sold));
  return (
    <OverviewList
      id="top-products"
      ranked
      heading={text.topProductsHeading}
      empty={text.emptyData}
      items={overview.topProducts.map((p) => ({
        id: p.id,
        name: p.name,
        href: productEditorHref(p.id),
        detail: fill(text.soldCount, { count: p.sold }),
        percent: (p.sold / best) * 100,
        tone: "accent",
      }))}
    />
  );
}
