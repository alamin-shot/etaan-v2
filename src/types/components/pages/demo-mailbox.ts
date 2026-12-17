import type { MailboxMessage } from "@/types/api/auth";
import type { AuthMessages } from "@/types/forms/auth";

export type MailboxTableProps = {
  t: AuthMessages;
  messages: readonly MailboxMessage[];
};
