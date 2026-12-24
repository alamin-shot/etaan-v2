import { OverviewList } from "./OverviewList";
import { RecentOrders } from "./RecentOrders";
import { ordersHref } from "@/lib/admin/orders/orders-href";
import { formatNumber } from "@/lib/text/format-number";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

// Orders of the period by where they are now (bar: share of the largest), and the newest orders.
export function OrdersOverview({ overview, t }: OverviewSectionProps) {
  const statuses = overview.ordersByStatus;
  const { from, to } = overview.period;
  const most = Math.max(1, ...statuses.map((item) => item.count));
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <OverviewList
        id="orders-by-status"
        heading={t.overview.ordersByStatusHeading}
        empty={t.overview.emptyData}
        items={statuses.map(({ status, count }) => ({
          id: status,
          name: t.orders.delivery[status],
          href: ordersHref({ status, from, to }),
          detail: formatNumber(count),
          percent: (count / most) * 100,
          tone: "accent",
        }))}
      />
      <RecentOrders overview={overview} t={t} />
    </div>
  );
}
