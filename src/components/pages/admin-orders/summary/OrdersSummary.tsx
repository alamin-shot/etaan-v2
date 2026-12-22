import { StatLinks } from "@/components/shared/admin";
import { ordersHref } from "@/lib/admin/orders/orders-href";
import type { OrdersSummaryProps } from "@/types/components/pages/admin-orders";

// What needs staff now, over all orders; each count opens its list.
export function OrdersSummary({ counts, current, t }: OrdersSummaryProps) {
  const label = t.orders.counts;
  const cards = [
    {
      label: label.toConfirm,
      count: counts.toConfirm,
      href: ordersHref({ status: "placed" }),
      icon: "receipt",
      tone: "accent",
    },
    {
      label: label.toShip,
      count: counts.toShip,
      href: ordersHref({ status: "packed" }),
      icon: "box",
      tone: "info",
    },
    {
      label: label.onTheWay,
      count: counts.onTheWay,
      href: ordersHref({ status: "shipped" }),
      icon: "truck",
      tone: "violet",
    },
    {
      label: label.failed,
      count: counts.failed,
      href: ordersHref({ status: "delivery_failed" }),
      icon: "warning",
      tone: "danger",
    },
  ] as const;
  return <StatLinks cards={cards} current={current} />;
}
