import { OverviewList } from "./OverviewList";
import { AuditTimeline } from "@/components/shared/admin";
import { Card } from "@/components/ui/card";
import { fill } from "@/lib/text/fill";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

// Top products, low stock and the last 5 audit entries ("Recent activity", D-250 Q7).
export function OverviewLists({ overview, t }: OverviewSectionProps) {
  const text = t.overview;
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <OverviewList
        heading={text.topProductsHeading}
        empty={text.emptyData}
        items={overview.topProducts.map((p) => ({
          ...p,
          detail: fill(text.soldCount, { count: p.sold }),
        }))}
      />
      <OverviewList
        heading={text.lowStockHeading}
        empty={text.emptyData}
        items={overview.lowStock.map((p) => ({
          ...p,
          detail: fill(text.stockLeft, { count: p.left }),
        }))}
      />
      <Card as="section" padding="md" className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">{text.recentActivityHeading}</h2>
        <AuditTimeline entries={overview.recentActivity} t={t} />
      </Card>
    </div>
  );
}
