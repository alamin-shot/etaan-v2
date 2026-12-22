import { describe, expect, it } from "vitest";

import { computeBreakdown } from "@/lib/pricing/compute-breakdown";
import { deliveryZoneOf } from "@/lib/pricing/delivery-zone-of";

// Items → delivery → total, in poisha (D-048, D-059, D-083).
describe("computeBreakdown", () => {
  const rule = { fee: 6_000, freeFrom: 200_000 };

  it("adds the zone's fee below the free-delivery amount, nothing from it up", () => {
    expect(computeBreakdown([{ price: 50_000, qty: 3 }], rule)).toEqual({
      subtotal: 150_000,
      delivery: 6_000,
      total: 156_000,
    });
    expect(computeBreakdown([{ price: 100_000, qty: 2 }], rule)).toEqual({
      subtotal: 200_000,
      delivery: 0,
      total: 200_000,
    });
  });

  it("no address yet: the delivery is not known", () => {
    expect(computeBreakdown([{ price: 50_000, qty: 1 }], null)).toEqual({
      subtotal: 50_000,
      delivery: null,
      total: 50_000,
    });
  });
});

describe("deliveryZoneOf", () => {
  it("only Dhaka district is inside Dhaka", () => {
    expect(deliveryZoneOf("dhaka")).toBe("inside_dhaka");
    expect(deliveryZoneOf("gazipur")).toBe("outside_dhaka");
  });
});
