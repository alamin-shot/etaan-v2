import Link from "next/link";

import { Panel, ShortTime } from "@/components/shared/admin";
import { DeliveryBadge } from "@/components/shared/admin/list";
import { Button } from "@/components/ui/button";
import { orderHref, ordersHref } from "@/lib/admin/orders/orders-href";
import { staffTime } from "@/lib/date/staff-time";
import { formatMoney } from "@/lib/money/format-money";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

// The five newest orders, for roles that may see orders (plan 20 Q7).
export function RecentOrders({ overview, t }: OverviewSectionProps) {
  if (!overview.recentOrders) return null;
  return (
    <Panel id="recent-orders" title={t.overview.recentOrdersHeading}>
      <ul className="flex flex-1 flex-col divide-y divide-border">
        {overview.recentOrders.map((order) => (
          <li
            key={order.id}
            className="flex max-h-24 flex-1 flex-wrap items-center gap-x-3 gap-y-1 px-5 py-3 text-sm"
          >
            <div className="min-w-0 flex-1">
              <Link
                href={orderHref(order.id)}
                prefetch={false}
                className="font-medium underline-offset-4 hover:underline"
              >
                {order.number}
              </Link>
              <p className="truncate text-xs text-fg-muted">
                {order.customer.name} ·{" "}
                <ShortTime time={staffTime(order.placedAt, t.today)} />
              </p>
            </div>
            <DeliveryBadge status={order.status.delivery} t={t} />
            <span className="font-semibold tabular-nums">
              {formatMoney(order.total.amount)}
            </span>
          </li>
        ))}
      </ul>
      <Button
        href={ordersHref({})}
        variant="link"
        size="sm"
        className="self-start px-5 py-3"
      >
        {t.overview.recentOrdersAll}
      </Button>
    </Panel>
  );
}
