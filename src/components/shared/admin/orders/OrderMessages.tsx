import { SendMessage } from "@/components/shared/admin/contact/SendMessage";
import { messagesFor } from "@/lib/admin/messages/messages-for";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { messageListSchema } from "@/validations/api/admin/message-schemas";
import type { OrderMessagesProps } from "@/types/admin/messages";

// "WhatsApp message" on an order, once there is a template that fits it.
export async function OrderMessages({ order, admin }: OrderMessagesProps) {
  if (!isModuleOn("messages")) return null;
  const [{ messages: t }, result] = await Promise.all([
    getDictionary("adminWork"),
    staffData({ method: "GET", path: "/admin/messages" }, messageListSchema),
  ]);
  const ready = result.ok
    ? messagesFor(result.data.items, order, admin.order.ship.otherCourier)
    : [];
  if (!ready.length) return null;
  const { name, phone } = order.address;
  return (
    <SendMessage
      {...{ name, phone, t }}
      messages={ready}
      closeLabel={admin.confirm.cancel}
    />
  );
}
