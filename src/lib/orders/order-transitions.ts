import type {
  DeliveryStatus,
  DeliveryStep,
  MoneyStatus,
  OrderStatus,
  TransitionResult,
} from "@/types/orders/status";

// The one list of allowed order moves (§18.9, D-282, plan 22 §4.6). Anything else is refused.
const DELIVERY_MOVES: Record<DeliveryStatus, readonly DeliveryStep[]> = {
  placed: ["confirmed", "cancelled"],
  confirmed: ["packed", "cancelled"],
  packed: ["shipped", "cancelled"],
  shipped: ["delivered", "delivery_failed"],
  delivery_failed: ["shipped", "returned"],
  delivered: [],
  returned: [],
  cancelled: [],
};

const MONEY_MOVES: Record<MoneyStatus, readonly MoneyStatus[]> = {
  due: ["collected", "nothing_due"],
  collected: ["settled"],
  settled: [],
  nothing_due: [],
};

// The next steps from here, in the order the buttons show them.
export const nextDelivery = (from: DeliveryStatus) => DELIVERY_MOVES[from];

// Name, phone and address can be corrected until the parcel ships (D-282 Q12).
export const contactIsOpen = (from: DeliveryStatus) =>
  DELIVERY_MOVES[from].includes("cancelled");

const refused = { ok: false, code: "INVALID_TRANSITION" } as const;

const moneyMayMove = (from: MoneyStatus, to: MoneyStatus) =>
  MONEY_MOVES[from].includes(to);

// Moves the parcel. The money follows on its own where it must: delivered → collected; cancelled
// or returned → nothing due.
export function moveDelivery(
  status: OrderStatus,
  to: DeliveryStatus,
): TransitionResult {
  if (!DELIVERY_MOVES[status.delivery].some((step) => step === to)) {
    return refused;
  }
  const money: MoneyStatus =
    to === "delivered"
      ? "collected"
      : to === "cancelled" || to === "returned"
        ? "nothing_due"
        : status.money;
  if (money !== status.money && !moneyMayMove(status.money, money)) {
    return refused;
  }
  return { ok: true, status: { delivery: to, money } };
}

// The courier has paid the shop: only after the cash was collected.
export function settleMoney(status: OrderStatus): TransitionResult {
  return moneyMayMove(status.money, "settled")
    ? { ok: true, status: { ...status, money: "settled" } }
    : refused;
}
