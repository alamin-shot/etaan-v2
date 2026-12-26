import { fieldsOf } from "@/lib/admin/messages/message-fields";
import { formatMoney } from "@/lib/money/format-money";
import { courierName } from "@/lib/orders/courier-name";
import { fill } from "@/lib/text/fill";
import type { Message, ReadyMessage } from "@/types/admin/messages";
import type { AdminOrder } from "@/types/api/admin/orders";

// The templates with this order's name, number and amounts filled in. One that needs what the order
// doesn't have yet, such as a tracking number, is left out.
export function messagesFor(
  templates: readonly Message[],
  { address, number, pricing, courier, ...order }: AdminOrder,
  otherCourier: string,
): ReadyMessage[] {
  const total = formatMoney(pricing.total.amount);
  const known: Readonly<Record<string, string>> = {
    name: address.name,
    number,
    total,
    toPay: order.toCollect ? formatMoney(order.toCollect.amount) : total,
    ...(courier && {
      courier: courierName(courier, otherCourier),
      tracking: courier.url ?? courier.trackingNumber,
    }),
  };
  return templates
    .filter(({ text }) => fieldsOf(text).every((field) => field in known))
    .map(({ id, name, text }) => ({ id, name, text: fill(text, known) }));
}
