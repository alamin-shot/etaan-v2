import { describe, expect, it } from "vitest";

import { moveDelivery, settleMoney } from "@/lib/orders/order-transitions";

// The one list of allowed order moves (§18.9).
describe("order transitions", () => {
  it("delivered means the cash was collected; then it can be settled", () => {
    const shipped = { delivery: "shipped", money: "due" } as const;
    const done = moveDelivery(shipped, "delivered");
    expect(done).toEqual({
      ok: true,
      status: { delivery: "delivered", money: "collected" },
    });
    if (!done.ok) return;
    expect(settleMoney(done.status)).toMatchObject({
      ok: true,
      status: { money: "settled" },
    });
  });

  it("cancelled or returned: nothing is due", () => {
    expect(
      moveDelivery({ delivery: "placed", money: "due" }, "cancelled"),
    ).toMatchObject({ status: { money: "nothing_due" } });
    expect(
      moveDelivery({ delivery: "delivery_failed", money: "due" }, "returned"),
    ).toMatchObject({ status: { money: "nothing_due" } });
  });

  it("refuses jumps, going back and settling too early", () => {
    const refused = { ok: false, code: "INVALID_TRANSITION" };
    expect(
      moveDelivery({ delivery: "placed", money: "due" }, "delivered"),
    ).toEqual(refused);
    expect(
      moveDelivery({ delivery: "delivered", money: "collected" }, "shipped"),
    ).toEqual(refused);
    expect(
      moveDelivery({ delivery: "shipped", money: "due" }, "cancelled"),
    ).toEqual(refused);
    expect(settleMoney({ delivery: "placed", money: "due" })).toEqual(refused);
  });
});
