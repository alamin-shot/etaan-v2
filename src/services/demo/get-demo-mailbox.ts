import "server-only";

import { cookies } from "next/headers";

import {
  DEMO_MAILBOX_COOKIE,
  DEMO_MAILBOX_HEADER,
  DEMO_MAILBOX_ID,
} from "@/constants/demo/demo-mailbox";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { mailboxResponseSchema } from "@/validations/api/auth/mailbox-schemas";

// Server: this browser's demo mailbox (D-229, D-237). Per request, never cached; only called by
// the demo page, which exists only on mocks outside production.
export async function getDemoMailbox() {
  const id = (await cookies()).get(DEMO_MAILBOX_COOKIE)?.value;
  if (!id || !DEMO_MAILBOX_ID.test(id)) {
    return { ok: true as const, data: { messages: [] }, meta: undefined };
  }
  return callDataSource(
    {
      method: "GET",
      path: "/demo/mailbox",
      headers: { [DEMO_MAILBOX_HEADER]: id },
    },
    mailboxResponseSchema,
  );
}
