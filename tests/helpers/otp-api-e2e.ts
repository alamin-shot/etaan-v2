import { expect, type APIRequestContext } from "@playwright/test";

import { shopCall } from "./server-calls-e2e";

// Signs in without a page, with an email code (D-240), reading the code from this context's demo
// mailbox page (D-229; the demo_mbx cookie is kept by the request context).
export async function signInByEmail(
  api: APIRequestContext,
  origin: string,
  email: string,
) {
  const target = { channel: "email", email };
  // Opening the mailbox first gives this context its mailbox id.
  await api.get("/demo/mailbox");
  const sent = await shopCall(api, origin, "POST", "/auth/otp/send", {
    ...target,
    purpose: "login",
  });
  expect(sent.status).toBe(200);
  const html = await (await api.get("/demo/mailbox")).text();
  const code = html.match(/data-testid="mailbox-code"[^>]*>(\d{6})</)?.[1];
  expect(code).toMatch(/^\d{6}$/);
  return shopCall(api, origin, "POST", "/auth/otp/verify", { ...target, code });
}
