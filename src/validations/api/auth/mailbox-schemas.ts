import { z } from "zod";

// GET /demo/mailbox (mock only, D-229): what this browser "received". Never on a real backend.
export const mailboxMessageTypeSchema = z.enum([
  "verify-email",
  "reset-password",
  "sign-in-code",
  "sign-up-attempt",
]);

export const mailboxMessageSchema = z.object({
  id: z.string().min(1),
  type: mailboxMessageTypeSchema,
  to: z.string().min(1),
  sentAt: z.iso.datetime({ offset: true }),
  link: z.string().startsWith("/").nullable(),
  code: z.string().nullable(),
});

export const mailboxResponseSchema = z.object({
  messages: z.array(mailboxMessageSchema),
});
