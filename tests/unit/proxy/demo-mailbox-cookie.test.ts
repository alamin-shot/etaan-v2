import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { demoMailboxCookie } from "@/lib/proxy/demo-mailbox-cookie";

const request = (path: string, cookie?: string) =>
  new NextRequest(new URL(path, "https://preview.example"), {
    headers: cookie ? { cookie } : {},
  });

// Demo mailbox id per browser (D-229, D-237): only on sign-in, account, checkout and demo pages.
describe("demo mailbox cookie", () => {
  it("sets a random httpOnly id on the sign-in page", () => {
    const res = demoMailboxCookie(request("/login"));
    const line = res?.headers.getSetCookie()[0] ?? "";
    expect(line).toMatch(/^demo_mbx=[0-9a-f-]{36}; Path=\/;/);
    expect(line).toMatch(/HttpOnly/i);
    expect(line).toMatch(/Secure/i);
  });

  it("sets it for the phone code of a checkout too (L8)", () => {
    const res = demoMailboxCookie(request("/checkout/code/co_1"));
    expect(res?.headers.getSetCookie()[0]).toMatch(/^demo_mbx=/);
  });

  it("keeps an existing id and ignores other pages", () => {
    const id = "0b6f4a52-3c1e-4b8a-9d2f-7e5c1a0b9d33";
    expect(
      demoMailboxCookie(request("/demo/mailbox", `demo_mbx=${id}`)),
    ).toBeNull();
    expect(demoMailboxCookie(request("/c/men"))).toBeNull();
    expect(demoMailboxCookie(request("/search"))).toBeNull();
  });
});
