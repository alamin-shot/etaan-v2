import { dhakaDay } from "@/lib/date/dhaka-day";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import type {
  AdminOrder,
  AdminOrderQuery,
  AdminOrderRow,
  OrderCounts,
} from "@/types/api/admin/orders";
import type { MockOrder } from "@/types/mocks/checkout";

export const toOrderRow = (order: MockOrder): AdminOrderRow => ({
  id: order.id,
  number: order.number,
  placedAt: order.placedAt,
  status: order.status,
  customer: { name: order.address.name, phone: order.address.phone },
  itemCount: order.lines.reduce((sum, line) => sum + line.qty, 0),
  total: order.pricing.total,
});

// What staff see: never the bag id or the account id.
export const toAdminOrder = (order: MockOrder): AdminOrder =>
  adminOrderSchema.parse({ ...order, guest: order.userId === null });

// Order number, or phone in any common form: 01712…, 1712…, +880 1712…
function matchesText(order: MockOrder, q: string) {
  const text = q.toUpperCase();
  if (order.number.includes(text)) return true;
  const digits = q.replace(/\D/g, "").replace(/^(?:880|0)/, "");
  return digits.length >= 4 && order.address.phone.includes(digits);
}

export function matchesOrder(
  order: MockOrder,
  { q, status, payment, from, to }: Omit<AdminOrderQuery, "page">,
) {
  const day = dhakaDay(order.placedAt);
  return (
    (!status || order.status.delivery === status) &&
    (!payment || order.status.money === payment) &&
    (!from || day >= from) &&
    (!to || day <= to) &&
    (!q || matchesText(order, q))
  );
}

export function orderCounts(orders: readonly MockOrder[]): OrderCounts {
  const count = (status: MockOrder["status"]["delivery"]) =>
    orders.filter((order) => order.status.delivery === status).length;
  return {
    toConfirm: count("placed"),
    toShip: count("packed"),
    onTheWay: count("shipped"),
    failed: count("delivery_failed"),
  };
}
