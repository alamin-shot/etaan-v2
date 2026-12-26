import type { CheckoutMessages } from "@/types/forms/checkout";
import type { CheckoutProblem } from "@/types/hooks/checkout";

// Server error code → a friendly text, and whether the way on is through the bag (§18.10).
export function checkoutProblem(
  code: string,
  t: CheckoutMessages,
): CheckoutProblem {
  const stay = (text: string) => ({ text, toBag: false });
  const toBag = (text: string) => ({ text, toBag: true });
  switch (code) {
    case "PRICE_CHANGED":
      return stay(t.priceChanged);
    case "OUT_OF_STOCK":
      return toBag(t.itemsGone);
    case "RESERVATION_EXPIRED":
      return toBag(t.holdLost);
    case "NOT_FOUND":
      return toBag(t.failed);
    case "ORDER_LIMIT":
      return stay(t.orderLimit);
    // Refused parcels before (D-310 Q8): the text never says "blocked".
    case "PHONE_BLOCKED":
      return stay(t.phoneBlocked);
    case "COD_OTP_REQUIRED":
      return stay(t.confirmPhone);
    case "RATE_LIMITED":
      return stay(t.tooMany);
    case "ORDERS_PAUSED":
      return stay(t.ordersPaused);
    case "OFFLINE":
      return stay(t.offline);
    case "NOT_PLACED":
      return stay(t.notPlaced);
    default:
      return stay(t.failed);
  }
}
