import { afterEach, describe, expect, it, vi } from "vitest";

import { formatMoney } from "@/lib/money/format-money";

// D-197, D-238: whole Taka, Western digits with ৳ first (English only).
describe("formatMoney", () => {
  it.each([
    [125_000, "৳1,250"],
    [0, "৳0"],
    [199_999_900, "৳1,999,999"],
  ])("%i poisha → %s", (poisha, expected) => {
    expect(formatMoney(poisha)).toBe(expected);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("warns in development when it receives paisa (the server must round, D-202)", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    formatMoney(125_050);
    expect(warn).toHaveBeenCalledOnce();
    expect(warn.mock.calls[0]?.[0]).toContain("D-202");
  });

  it("stays quiet for whole Taka", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    formatMoney(125_000);
    expect(warn).not.toHaveBeenCalled();
  });

  it("stays quiet in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    formatMoney(125_050);
    expect(warn).not.toHaveBeenCalled();
    vi.unstubAllEnvs();
  });
});
