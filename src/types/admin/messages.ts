import type { z } from "zod";

import type { ItemAction, ItemsText } from "@/types/admin/items";
import type { AdminOrder } from "@/types/api/admin/orders";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { AdminMessages } from "@/types/forms/admin";
import type { Messages } from "@/types/i18n/messages";
import type { createMessageFormSchema } from "@/validations/admin/message-form-schema";
import type {
  messageSchema,
  messageUpdateSchema,
  messageWriteSchema,
} from "@/validations/api/admin/message-schemas";

export type Message = z.output<typeof messageSchema>;
export type MessageWrite = z.output<typeof messageWriteSchema>;
export type MessageUpdate = z.output<typeof messageUpdateSchema>;
export type MessagesText = Messages["adminWork"]["messages"];
export type MessageFormValues = z.infer<
  ReturnType<typeof createMessageFormSchema>
>;

/** A template with an order's details filled in. */
export type ReadyMessage = Pick<Message, "id" | "name" | "text">;

export type MessageFormProps = {
  /** null: a new one. */
  message: Message | null;
  t: MessagesText;
  ui: AdminUiText;
};

export type MessagesListProps = {
  items: Message[];
  canEdit: boolean;
  /** The row menu; none while the list tools are off. */
  actions: readonly ItemAction[];
  text: ItemsText;
  t: MessagesText;
  ui: AdminUiText;
};

export type SendMessageProps = {
  name: string;
  phone: string;
  messages: ReadyMessage[];
  t: MessagesText;
  closeLabel: string;
};

export type OrderMessagesProps = { order: AdminOrder; admin: AdminMessages };
