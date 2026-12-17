import { testRouter } from "./mock-router";
import { DEMO_MAILBOX_HEADER } from "@/constants/demo/demo-mailbox";
import type { MailboxMessage } from "@/types/api/auth";

// Calls into the mock auth routes as one browser with a demo mailbox (D-229), no HTTP.
export function mailboxBrowser(id = crypto.randomUUID()) {
  const headers = { [DEMO_MAILBOX_HEADER]: id };
  const post = (path: `/${string}`, body: unknown) =>
    testRouter({ method: "POST", path, body, headers });
  const messages = async () => {
    const res = await testRouter({
      method: "GET",
      path: "/demo/mailbox",
      headers,
    });
    return (res.body as { data: { messages: MailboxMessage[] } }).data.messages;
  };
  const latest = async () => (await messages())[0];
  // The token of the newest message's link (/verify-email?token=… or /reset-password?token=…).
  const latestToken = async () =>
    new URL((await latest())?.link ?? "/", "http://x").searchParams.get(
      "token",
    ) ?? "";
  return { post, messages, latest, latestToken };
}

export const errorOf = (body: unknown) =>
  (body as { error: { code: string; fieldErrors?: Record<string, string[]> } })
    .error;
