import { describe, expect, it } from "vitest";

import { orderSteps } from "@/lib/admin/orders/order-steps";
import { telHref, whatsappHref } from "@/lib/phone/phone-links";
import t from "@/messages/en/admin.json";
import type { DeliveryStatus } from "@/types/orders/status";

// Plan 24 batch B: step line and phone links.
const steps = (...taken: DeliveryStatus[]) =>
  orderSteps(
    {
      timeline: taken.map((status, day) => ({ status, at: `day ${day}` })),
      status: { delivery: taken.at(-1) ?? "placed", money: "due" },
    },
    t.orders.delivery,
    (at) => at,
  ).map(({ id, state, note, now }) => [id, state, note, now]);

describe("order steps", () => {
  it("marks what is done, where it is and what is left", () => {
    expect(steps("placed", "confirmed")).toEqual([
      ["placed", "done", "day 0", false],
      ["confirmed", "current", "day 1", true],
      ["packed", "todo", undefined, false],
      ["shipped", "todo", undefined, false],
      ["delivered", "todo", undefined, false],
    ]);
  });

  it("ends at a problem when the order left the normal way", () => {
    expect(steps("placed", "cancelled")).toEqual([
      ["placed", "done", "day 0", false],
      ["cancelled", "problem", "day 1", true],
    ]);
  });

  it("goes back to the normal way when the parcel is sent again", () => {
    const again = steps(
      "placed",
      "confirmed",
      "packed",
      "shipped",
      "delivery_failed",
      "shipped",
    );
    expect(again[3]).toEqual(["shipped", "current", "day 5", true]);
    expect(again).toHaveLength(5);
  });
});

it("phone links", () => {
  expect(telHref("+8801712345678")).toBe("tel:+8801712345678");
  expect(whatsappHref("+8801712345678")).toBe("https://wa.me/8801712345678");
});
