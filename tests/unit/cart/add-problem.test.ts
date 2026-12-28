import { describe, expect, it } from "vitest";

import { addProblem } from "@/lib/cart/add-problem";
import cart from "@/messages/en/cart.json";

describe("addProblem", () => {
  it("says why the item was not added", () => {
    expect(addProblem(null, null, cart)).toBe("");
    expect(addProblem("OUT_OF_STOCK", null, cart)).toBe(cart.soldOut);
    expect(addProblem("CART_FULL", null, cart)).toBe(
      "Your bag is full. Remove an item to add another.",
    );
    expect(addProblem("QTY_LIMIT", 5, cart)).toContain("5");
    expect(addProblem("QTY_LIMIT", null, cart)).toBe(cart.failed);
    expect(addProblem("UNAVAILABLE", null, cart)).toBe(cart.failed);
  });
});
