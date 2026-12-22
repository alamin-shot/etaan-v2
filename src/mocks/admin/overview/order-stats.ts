import { dhakaDay } from "@/lib/date/dhaka-day";
import { addDays } from "@/lib/date/iso-date";
import { DELIVERY_STATUSES } from "@/constants/orders/order-status";
import type { DatePeriod } from "@/types/admin/overview";
import type { MockOrder } from "@/types/mocks/checkout";

const TOP = 5;
const sum = (orders: readonly MockOrder[]) =>
  orders.reduce((total, order) => total + order.pricing.total.amount, 0);

// Cancelled and returned orders bring no money, so they are not sales.
const isSale = (order: MockOrder) => order.status.money !== "nothing_due";

export const ordersIn = (orders: readonly MockOrder[], period: DatePeriod) =>
  orders.filter((order) => {
    const day = dhakaDay(order.placedAt);
    return day >= period.from && day <= period.to;
  });

// The five figures of a period, from the orders placed in it.
export function orderTotals(orders: readonly MockOrder[]) {
  const sold = orders.filter(isSale);
  const due = orders.filter((order) => order.status.money === "due");
  const back = orders.filter((order) => order.status.delivery === "returned");
  const sales = sum(sold);
  return {
    sales,
    orders: orders.length,
    aov: sold.length ? Math.round(sales / sold.length) : 0,
    returnRate: orders.length
      ? Math.round((back.length / orders.length) * 1000) / 10
      : 0,
    codDue: sum(due),
    codOrders: due.length,
  };
}

// Sales of every day of a period.
export function salesByDay(orders: readonly MockOrder[], period: DatePeriod) {
  const days = new Map<string, number>();
  for (let day = period.from; day <= period.to; day = addDays(day, 1)) {
    days.set(day, 0);
  }
  for (const order of orders.filter(isSale)) {
    const day = dhakaDay(order.placedAt);
    const soFar = days.get(day);
    if (soFar !== undefined) days.set(day, soFar + order.pricing.total.amount);
  }
  return days;
}

export function topProducts(orders: readonly MockOrder[]) {
  const sold = new Map<string, { id: string; name: string; sold: number }>();
  for (const { product, qty } of orders
    .filter(isSale)
    .flatMap((o) => o.lines)) {
    const before = sold.get(product.id)?.sold ?? 0;
    const { id, name } = product;
    sold.set(id, { id, name, sold: before + qty });
  }
  return [...sold.values()].sort((a, b) => b.sold - a.sold).slice(0, TOP);
}

export const countByStatus = (orders: readonly MockOrder[]) =>
  DELIVERY_STATUSES.map((status) => ({
    status,
    count: orders.filter((order) => order.status.delivery === status).length,
  }));
