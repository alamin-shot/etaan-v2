import { describe, expect, it } from "vitest";

import { discountProblem } from "@/lib/cart/discount-problem";
import t from "@/messages/en/cart.json";
import type { CartLabels } from "@/types/components/features/cart";

const labels: CartLabels = t;
const say = (code: string, meta?: Record<string, unknown>) =>
  discountProblem({ code, meta }, labels);

describe("why a discount code isn't taken (D-310 Q5)", () => {
  it("one text for every code that doesn't work", () => {
    expect(say("CODE_NO_MATCH")).toBe(labels.codeNoMatch);
    expect(say("CODE_INVALID")).toBe(labels.codeInvalid);
    expect(say("VALIDATION_FAILED")).toBe(labels.codeInvalid);
  });

  it("names the smallest order, and too many tries", () => {
    const minSpend = { amount: 100000, currency: "BDT" };
    expect(say("CODE_MIN_SPEND", { minSpend })).toContain("৳1,000");
    expect(say("CODE_MIN_SPEND")).toBe(labels.codeInvalid);
    expect(say("RATE_LIMITED")).toBe(labels.codeTooMany);
    expect(say("INTERNAL")).toBe(labels.failed);
  });
});
