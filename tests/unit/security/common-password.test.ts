import { describe, expect, it } from "vitest";

import { isCommonPassword } from "@/lib/security/is-common-password";

// SecLists 10k-most-common, case-insensitive (D-094).
describe("common-password list", () => {
  it.each(["password", "123456", "Password1", "QWERTY"])(
    "%s is common",
    async (pw) => {
      expect(await isCommonPassword(pw)).toBe(true);
    },
  );

  it("a long unusual password is fine", async () => {
    expect(await isCommonPassword("quiet-river-42-etaan")).toBe(false);
  });
});
