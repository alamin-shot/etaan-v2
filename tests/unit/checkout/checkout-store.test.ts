import { describe, expect, it } from "vitest";

import { selectPlaceStatus } from "@/store/checkout/checkout-selectors";
import { createCheckoutStore } from "@/store/checkout/create-checkout-store";

// "Place order" (§18.8): one key per attempt, a new one only after a clear refusal.
describe("checkout store", () => {
  it("keeps the key while it is not known whether the order exists", () => {
    const store = createCheckoutStore();
    const key = store.getState().beginPlacing("co_1");
    expect(store.getState().status).toBe("placing");
    expect(store.getState().beginPlacing("co_1")).toBeNull();
    store.getState().setUnsure();
    expect(store.getState().beginPlacing("co_1")).toBe(key);
    store.getState().setIdle(true);
    expect(store.getState().beginPlacing("co_1")).toBe(key);
  });

  it("a clear refusal, or another checkout, gets a new key", () => {
    const store = createCheckoutStore();
    const key = store.getState().beginPlacing("co_1");
    store.getState().setIdle();
    const second = store.getState().beginPlacing("co_1");
    expect(second).not.toBe(key);
    expect(store.getState().beginPlacing("co_2")).not.toBe(second);
    expect(selectPlaceStatus("co_1")(store.getState())).toBe("idle");
    expect(selectPlaceStatus("co_2")(store.getState())).toBe("placing");
  });
});
