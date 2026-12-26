import { OverviewList } from "./OverviewList";
import { ordersHref } from "@/lib/admin/orders/orders-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { formatNumber } from "@/lib/text/format-number";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

// Website, phone, Facebook…: where the period's orders came from (plan 25 N).
export async function OrdersBySource({ overview, t }: OverviewSectionProps) {
  const sources = overview.ordersBySource;
  if (!sources) return null;
  const { source: names } = await getDictionary("adminOrderDesk");
  const { from, to } = overview.period;
  const most = Math.max(1, ...sources.map(({ count }) => count));
  return (
    <OverviewList
      id="orders-by-source"
      heading={t.overview.sourcesHeading}
      empty={t.overview.emptyData}
      items={sources.map(({ source, count }) => ({
        id: source,
        name: names[source],
        href: ordersHref({ source, from, to }),
        detail: formatNumber(count),
        percent: (count / most) * 100,
        tone: "accent",
      }))}
    />
  );
}
