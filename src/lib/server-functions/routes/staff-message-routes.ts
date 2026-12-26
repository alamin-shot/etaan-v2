import "server-only";

import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  messageSchema,
  messageUpdateSchema,
  messageWriteSchema,
} from "@/validations/api/admin/message-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const message = { module: "messages", result: messageSchema } as const;

// Message templates (BACKEND-ADMIN §32).
export const STAFF_MESSAGE_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...message,
    method: "POST",
    pattern: "/messages",
    permission: "settings.edit",
    body: messageWriteSchema,
    keyed: true,
  }),
  moduleWrite({
    ...message,
    method: "PATCH",
    pattern: "/messages/:id",
    permission: "settings.edit",
    body: messageUpdateSchema,
  }),
];
