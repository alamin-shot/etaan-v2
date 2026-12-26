import { adminRequest } from "@/lib/admin/http/admin-request";
import { messageSchema } from "@/validations/api/admin/message-schemas";
import type { MessageUpdate, MessageWrite } from "@/types/admin/messages";

// Message templates (BACKEND-ADMIN §32); nothing is ever sent from here.
export const addMessage = (data: MessageWrite, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/messages", data, idempotencyKey },
    messageSchema,
  );

export const updateMessage = (id: string, data: MessageUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/messages/${id}`, data },
    messageSchema,
  );
