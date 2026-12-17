import { describe, expect, it } from "vitest";

import { parseLoginReason } from "@/lib/auth/parse-login-reason";
import { readLinkToken } from "@/lib/auth/read-link-token";
import { safeReturnTo } from "@/lib/auth/safe-return-to";
import { toBdPhone, toLocalPhone } from "@/lib/auth/to-bd-phone";

describe("auth helpers (M5 batch 5)", () => {
  it.each([
    ["01712345678", "+8801712345678"],
    ["1712345678", "+8801712345678"],
    ["+880 1712-345678", "+8801712345678"],
    ["8801912345678", "+8801912345678"],
  ])("phone %s → %s", (input, e164) => {
    expect(toBdPhone(input)).toBe(e164);
    expect(toLocalPhone(e164)).toBe(`0${e164.slice(4)}`);
  });

  it.each(["01212345678", "0171234567", "+14155550100", "abc", ""])(
    "phone %s is refused",
    (input) => expect(toBdPhone(input)).toBeNull(),
  );

  it.each([
    ["/c/men?size=M", "/c/men?size=M"],
    ["/checkout/address#x", "/checkout/address#x"],
    ["//evil.test/x", "/"],
    ["https://evil.test", "/"],
    ["/\\evil.test", "/"],
    ["javascript:alert(1)", "/"],
    ["/a\nb", "/"],
    [null, "/"],
  ])("returnTo %s → %s (D-234)", (input, out) => {
    expect(safeReturnTo(input)).toBe(out);
  });

  it("only listed login reasons are accepted", () => {
    expect(parseLoginReason("expired")).toBe("expired");
    expect(parseLoginReason("password-reset")).toBe("password-reset");
    expect(parseLoginReason("email-confirmed")).toBe("email-confirmed");
    expect(parseLoginReason("hacked")).toBeNull();
    expect(parseLoginReason(["expired"])).toBeNull();
  });

  it("link tokens need a plausible length", () => {
    expect(readLinkToken(`?token=${"a".repeat(43)}`)).toHaveLength(43);
    expect(readLinkToken("?token=short")).toBeNull();
    expect(readLinkToken("")).toBeNull();
  });
});
