import { describe, expect, it } from "vitest";

import { roundDownToTaka } from "@/lib/pricing/round-down-to-taka";

describe("roundDownToTaka (D-204)", () => {
  it.each([
    [125_000, 125_000],
    [125_001, 125_000],
    [125_050, 125_000],
    [125_099, 125_000],
    [99, 0],
    [0, 0],
  ])("%i poisha → %i", (input, expected) => {
    expect(roundDownToTaka(input)).toBe(expected);
  });

  it("never returns more than the input (charges and refunds)", () => {
    for (let poisha = 0; poisha < 1_000; poisha += 7) {
      expect(roundDownToTaka(poisha)).toBeLessThanOrEqual(poisha);
    }
  });

  it.each([-1, 1.5, Number.NaN])("rejects %s", (bad) => {
    expect(() => roundDownToTaka(bad)).toThrow(RangeError);
  });
});
