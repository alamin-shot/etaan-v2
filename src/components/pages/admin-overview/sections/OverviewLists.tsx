import { OverviewList } from "./OverviewList";
import { AuditTimeline, Panel } from "@/components/shared/admin";
import { productEditorHref } from "@/lib/admin/products/editor-values";
import { productsHref } from "@/lib/admin/products/products-href";
import { fill } from "@/lib/text/fill";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

// Top products (bar: share of the best seller), low stock (bar: what is left of the product's own
// limit, D-267) and the last 5 audit entries ("Recent activity", D-250 Q7).
export function OverviewLists({ overview, t }: OverviewSectionProps) {
  const text = t.overview;
  const best = Math.max(1, ...overview.topProducts.map((p) => p.sold));
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3">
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
      <Panel
        id="recent-activity"
        title={text.recentActivityHeading}
        className="lg:col-span-2 2xl:col-span-1"
      >
        <AuditTimeline
          entries={overview.recentActivity}
          empty={text.emptyData}
          t={t}
        />
      </Panel>
    </div>
  );
}
