import { withCount } from "@/lib/admin/list/with-count";
import { ordersHref } from "@/lib/admin/orders/orders-href";
import type { AdminOrderQuery, OrderCounts } from "@/types/api/admin/orders";
import type { AdminMessages } from "@/types/forms/admin";

const TABS = [
  { status: "placed", count: "toConfirm" },
  { status: "confirmed", count: "toPack" },
  { status: "packed", count: "toShip" },
  { status: "shipped", count: "onTheWay" },
  { status: "delivery_failed", count: "failed" },
] as const;

// What needs staff now, each tab with its count over all orders (D-310). A tab opens exactly the
// list it counted, so other filters go.
export const orderTabs = (
  counts: OrderCounts,
  t: AdminMessages["orders"],
  toCall?: string,
) => [
  ...TABS.map(({ status, count: name }) => {
    const label = withCount(t.counts[name], counts[name], t.tabs.count);
    return { id: status, label, href: ordersHref({ status }) };
  }),
  // Who has to be called again now (order desk).
  ...(toCall
    ? [
        {
          id: "call",
          label: withCount(toCall, counts.toCall, t.tabs.count),
          href: ordersHref({ call: "due" }),
        },
      ]
    : []),
  { id: "all", label: t.tabs.all, href: ordersHref({}) },
];

// The marked tab; a status without a tab of its own (e.g. delivered) marks none.
export const currentOrderTab = ({
  status,
  call,
}: Pick<AdminOrderQuery, "status" | "call">) =>
  call ? "call" : (status ?? "all");
