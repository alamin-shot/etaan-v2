import {
  DEMO_MAILBOX_HEADER,
  DEMO_MAILBOX_ID,
} from "@/constants/demo/demo-mailbox";
import { newId } from "@/mocks/helpers/secure-token";
import { mailboxListSchema } from "@/mocks/store/flow-schemas";
import type { DataSourceRequest } from "@/types/data-source/request";
import type { MailboxMessage } from "@/types/api/auth";
import type { OutgoingMessage } from "@/types/mocks/auth-flows";
import type { MockStore } from "@/types/mocks/store";

// Demo mailbox (D-229, D-237): one list per browser, newest first, at most 50, kept one day.
const MAX_MESSAGES = 50;
const TTL_S = 24 * 60 * 60;
const key = (mailboxId: string) => `demo/mailbox/${mailboxId}`;

export function mailboxIdOf(request: DataSourceRequest) {
  const id = request.headers?.[DEMO_MAILBOX_HEADER];
  return id && DEMO_MAILBOX_ID.test(id) ? id : null;
}

export async function listMailbox(store: MockStore, mailboxId: string) {
  const parsed = mailboxListSchema.safeParse(await store.get(key(mailboxId)));
  return parsed.success ? parsed.data : [];
}

// "Sends" a message: without a mailbox id (no demo cookie) it simply goes nowhere.
export async function deliver(
  store: MockStore,
  request: DataSourceRequest,
  message: OutgoingMessage,
  now: Date,
) {
  const mailboxId = mailboxIdOf(request);
  if (!mailboxId) return;
  const entry: MailboxMessage = {
    ...message,
    id: newId("msg"),
    sentAt: now.toISOString(),
  };
  const list = [entry, ...(await listMailbox(store, mailboxId))];
  await store.set(key(mailboxId), list.slice(0, MAX_MESSAGES), TTL_S);
}
