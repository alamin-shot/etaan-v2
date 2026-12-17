import { expect, type APIRequestContext } from "@playwright/test";

// Signs in through the BFF with an email code (D-240), reading the code from this context's demo
// mailbox page (D-229; the demo_mbx cookie is kept by the request context).
export async function signInByEmail(api: APIRequestContext, email: string) {
  const target = { channel: "email", email };
  const sent = await api.post("/api/auth/otp/send", {
    data: { ...target, purpose: "login" },
  });
  expect(sent.status()).toBe(200);
  const html = await (await api.get("/demo/mailbox")).text();
  const code = html.match(/data-testid="mailbox-code"[^>]*>(\d{6})</)?.[1];
  expect(code).toMatch(/^\d{6}$/);
  return api.post("/api/auth/otp/verify", { data: { ...target, code } });
}
