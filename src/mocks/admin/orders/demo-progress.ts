import { addDays } from "@/lib/date/iso-date";
import { dhakaTime } from "@/lib/date/dhaka-day";
import { moveDelivery, settleMoney } from "@/lib/orders/order-transitions";
import { hash } from "@/mocks/helpers/hash";
import type { DeliveryStatus } from "@/types/orders/status";
import type { MockOrder } from "@/types/mocks/checkout";

const PARTNERS = ["pathao", "steadfast", "redx", "paperfly"] as const;
const SETTLED_AFTER_DAYS = 12;

// [status, day after the order, minutes after midnight]. About 4 % are cancelled, 6 % come back.
function planFor(id: string): [DeliveryStatus, number, number][] {
  const roll = hash(`${id}|outcome`) % 100;
  if (roll < 4) return [["cancelled", 0, 1360]];
  const end: [DeliveryStatus, number, number][] =
    roll < 10
      ? [
          ["delivery_failed", 4, 960],
          ["returned", 7, 780],
        ]
      : [["delivered", 4, 840]];
  return [
    ["confirmed", 0, 1330 + (hash(id) % 60)],
    ["packed", 1, 660],
    ["shipped", 2, 720],
    ...end,
  ];
}

// How far a demo order is `age` days later: a step shows from the day after it happened, so today's
// orders wait for staff and an order never changes during the day.
export function demoProgress(
  base: MockOrder,
  day: string,
  age: number,
): MockOrder {
  let order = base;
  for (const [to, after, minutes] of planFor(base.id)) {
    if (age <= after) break;
    const moved = moveDelivery(order.status, to);
    if (!moved.ok) break;
    const step = { status: to, at: dhakaTime(addDays(day, after), minutes) };
    order = {
      ...order,
      status: moved.status,
      timeline: [...order.timeline, step],
      version: order.version + 1,
      ...(to === "shipped" ? { courier: demoCourier(base.id) } : {}),
      ...(to === "cancelled" ? { cancelReason: "Customer cancelled." } : {}),
    };
  }
  const settled = age >= SETTLED_AFTER_DAYS && settleMoney(order.status);
  return settled && settled.ok ? { ...order, status: settled.status } : order;
}

const demoCourier = (id: string) => ({
  courier: PARTNERS[hash(id) % PARTNERS.length] ?? PARTNERS[0],
  trackingNumber: String(10_000_000 + (hash(`${id}|parcel`) % 90_000_000)),
  url: null,
});
