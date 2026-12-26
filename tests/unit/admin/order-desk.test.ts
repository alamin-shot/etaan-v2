import { describe, expect, it } from "vitest";

import {
  emptyOrderItems,
  orderItemsBody,
  quoteRequest,
} from "@/lib/admin/orders/order-items";
import {
  emptyOrderNew,
  toOrderCreate,
} from "@/lib/admin/orders/order-new-form";
import t from "@/messages/en/admin-order-desk.json";
import checkout from "@/messages/en/checkout.json";
import { createOrderNewSchema } from "@/validations/admin/order-desk-form-schemas";

// Plan 25 J: what the new-order form checks and sends.
const line = {
  skuId: "polo-white-M",
  qty: 2,
  name: "Polo",
  options: "White · M",
  image: null,
};
const filled = {
  ...emptyOrderNew(),
  lines: [line],
  total: 240000,
  source: "phone" as const,
  name: "Nadia Islam",
  phone: "01711000001",
  divisionCode: "dhaka",
  districtCode: "dhaka",
  area: "Dhanmondi",
  street: "House 1",
};
const problems = (values: object) => {
  const result = createOrderNewSchema({ desk: t.errors, checkout }).safeParse({
    ...filled,
    ...values,
  });
  return result.error?.issues.map(({ path }) => path.join(".")) ?? [];
};

describe("a new order by staff", () => {
  it("needs items, a source and a total; a discount needs a reason", () => {
    expect(problems({})).toEqual([]);
    expect(problems({ lines: [], source: "", total: null })).toEqual(
      expect.arrayContaining(["lines", "source"]),
    );
    expect(problems({ total: null })).toEqual(["total"]);
    expect(problems({ kind: "percent", percent: "0" })).toEqual([
      "percent",
      "reason",
    ]);
    expect(problems({ kind: "amount", amount: null, reason: "x" })).toEqual([
      "amount",
    ]);
    expect(problems({ phone: "123" })).toEqual(["phone"]);
  });

  it("sends ids, amounts of pieces and the total staff saw, never a price", () => {
    const body = toOrderCreate({
      ...filled,
      kind: "percent",
      percent: "10",
      reason: "Friend",
    });
    expect(body.lines).toEqual([{ skuId: "polo-white-M", qty: 2 }]);
    expect(body.discount).toEqual({
      kind: "percent",
      value: 10,
      reason: "Friend",
    });
    expect(body.address.phone).toBe("+8801711000001");
    expect(body.total).toBe(240000);
  });

  it("asks for a total only when there is something to price", () => {
    expect(quoteRequest(emptyOrderItems())).toBeNull();
    const unfinished = { ...emptyOrderItems(), lines: [line], percent: "" };
    expect(
      quoteRequest({ ...unfinished, kind: "percent" })?.discount,
    ).toBeNull();
    expect(orderItemsBody({ ...unfinished, total: 5 }).discount).toBeNull();
  });
});
