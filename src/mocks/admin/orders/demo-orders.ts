import { dhakaDay, dhakaTime } from "@/lib/date/dhaka-day";
import { addDays, isoToUtc } from "@/lib/date/iso-date";
import { computeBreakdown } from "@/lib/pricing/compute-breakdown";
import { demoLines } from "@/mocks/admin/orders/demo-lines";
import { demoProgress } from "@/mocks/admin/orders/demo-progress";
import { DEMO_CUSTOMERS, FALLBACK } from "@/mocks/data/orders/demo-customers";
import { money } from "@/mocks/handlers/cart/cart-line";
import { deliveryTerms } from "@/mocks/handlers/checkout/delivery-terms";
import { hash } from "@/mocks/helpers/hash";
import type { MockOrder } from "@/types/mocks/checkout";

// The demo shop has 60 days of orders: "last 30 days" and the 30 days before it.
const DEMO_DAYS = 60;
const DAY_MS = 24 * 60 * 60 * 1000;
const dayNumber = (day: string) => isoToUtc(day).getTime() / DAY_MS;
const cache = new Map<string, MockOrder[]>();

function demoOrder(day: string, index: number): MockOrder {
  const id = `demo-${day.replaceAll("-", "")}-${index}`;
  const customer = DEMO_CUSTOMERS[hash(id) % DEMO_CUSTOMERS.length] ?? FALLBACK;
  const placedAt = dhakaTime(day, 420 + (hash(`${id}|time`) % 870));
  const lines = demoLines(id);
  const { rule, delivery } = deliveryTerms(customer.districtCode);
  const totals = computeBreakdown(
    lines.map((line) => ({ price: line.unitPrice.amount, qty: line.qty })),
    rule,
  );
  // Multiplying by a number without a common factor gives every order its own 8 digits.
  const digits = ((dayNumber(day) * 100 + index) * 7_654_321) % 100_000_000;
  return {
    id,
    number: `ET-${String(digits).padStart(8, "0")}`,
    placedAt,
    status: { delivery: "placed", money: "due" },
    timeline: [{ status: "placed", at: placedAt }],
    courier: null,
    paymentMethod: "cod",
    lines,
    address: {
      ...customer,
      phone: `+88013000000${String(hash(id) % 90).padStart(2, "0")}`,
      email: null,
      note: "",
    },
    delivery,
    pricing: {
      subtotal: money(totals.subtotal),
      delivery: money(totals.delivery ?? 0),
      total: money(totals.total),
    },
    version: 1,
    cancelReason: null,
    notes: [],
    session: "",
    userId: null,
  };
}

// 20 to 60 orders a day; the same day always gives the same orders.
function ordersOf(day: string) {
  const known = cache.get(day);
  if (known) return known;
  const count = 20 + (hash(`orders|${day}`) % 41);
  const made = Array.from({ length: count }, (_, i) => demoOrder(day, i));
  cache.set(day, made);
  return made;
}

// Every demo order placed up to now, each as far as it would be today.
export function demoOrders(now: Date): MockOrder[] {
  const today = dhakaDay(now.toISOString());
  return Array.from({ length: DEMO_DAYS }, (_, age) => {
    const day = addDays(today, -age);
    return ordersOf(day)
      .filter((order) => new Date(order.placedAt) <= now)
      .map((order) => demoProgress(order, day, age));
  }).flat();
}
