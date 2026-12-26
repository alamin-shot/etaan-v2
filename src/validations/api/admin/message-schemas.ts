import { z } from "zod";

import { MESSAGE_LIMITS as MAX } from "@/constants/admin/messages";
import { hasOnlyKnownFields } from "@/lib/admin/messages/message-fields";

// WhatsApp texts staff send themselves (BACKEND-ADMIN §32).
export const messageWriteSchema = z.object({
  name: z.string().trim().min(1).max(MAX.name),
  text: z.string().trim().min(1).max(MAX.text).refine(hasOnlyKnownFields),
});
export const messageUpdateSchema = messageWriteSchema.extend({
  version: z.int().positive(),
});
export const messageSchema = z.object({
  id: z.string().min(1).max(120),
  name: z.string(),
  text: z.string(),
  version: z.int().positive(),
});
/** GET /admin/messages: by name; for everyone who may see orders. */
export const messageListSchema = z.object({ items: z.array(messageSchema) });
