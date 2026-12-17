import { listMailbox, mailboxIdOf } from "@/mocks/helpers/mailbox";
import { ok } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

// GET /demo/mailbox (mock only, D-229): this browser's sign-in codes, newest first.
export const getMailbox: MockHandler = async (request, { store }) => {
  const mailboxId = mailboxIdOf(request);
  const messages = mailboxId ? await listMailbox(store, mailboxId) : [];
  return ok({ messages });
};
