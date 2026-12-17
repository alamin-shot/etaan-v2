import { connection } from "next/server";

import { MailboxTable } from "./MailboxTable";
import { FormAlert } from "@/components/shared/form";
import { getDemoMailbox } from "@/services/demo/get-demo-mailbox";
import type { AuthTextProps } from "@/types/components/pages/auth";

// Per-request part of the mailbox page (reads this browser's cookie).
export async function MailboxMessages({ t }: AuthTextProps) {
  await connection();
  const result = await getDemoMailbox();
  if (!result.ok) return <FormAlert tone="error">{t.failed}</FormAlert>;
  return <MailboxTable t={t} messages={result.data.messages} />;
}
