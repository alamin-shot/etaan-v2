import { z } from "zod";

// GET /demo/mailbox (mock only, D-229, D-240): the sign-in codes this browser "received" by SMS
// or email. Never on a real backend.
export const mailboxMessageTypeSchema = z.enum(["sign-in-code"]);

export const mailboxMessageSchema = z.object({
  id: z.string().min(1),
  type: mailboxMessageTypeSchema,
  to: z.string().min(1),
  sentAt: z.iso.datetime({ offset: true }),
  code: z.string(),
});

export const mailboxResponseSchema = z.object({
  messages: z.array(mailboxMessageSchema),
});
