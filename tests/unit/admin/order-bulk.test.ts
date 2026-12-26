import { describe, expect, it } from "vitest";

import { orderBulkActions } from "@/lib/admin/orders/order-bulk-actions";
import { parsePrintIds } from "@/lib/admin/orders/parse-print-ids";
import t from "@/messages/en/admin.json";
import desk from "@/messages/en/admin-order-desk.json";
import type { OrderBulkInput } from "@/types/hooks/admin-order-bulk";
import type { DeliveryStatus } from "@/types/orders/status";

// Plan 24 B, plan 25 J and K.
describe("ticked orders", () => {
  it("offers only what the role may do", () => {
    const row = (id: string, delivery: DeliveryStatus) => ({
      id,
      status: { delivery, money: "due" as const },
    });
    let prints: OrderBulkInput["prints"] = [];
    const run = (codes: string[], ...states: DeliveryStatus[]) =>
      orderBulkActions({
        can: (code) => codes.includes(code),
        rows: ["a", "b"].map((id, n) => row(id, states[n] ?? "placed")),
        step: () => {},
        settle: () => {},
        desk: states.length ? desk : null,
        prints,
        t: t.orders,
      }).map((action) => action.href ?? action.id);
    const ids = (...codes: string[]) => run(codes);
    // One next step, only when every ticked order can take it.
    const all = ["orders.approve", "orders.edit"];
    expect(run(all, "placed", "placed")[0]).toBe("confirmed");
    expect(run(all, "packed", "delivery_failed")[0]).toBe("shipped");
    expect(run(all, "placed", "confirmed")).toHaveLength(1);
    expect(run(["orders.edit"], "placed", "placed")).toHaveLength(1);
    // With billing: invoices too, and payouts instead of "Mark as settled".
    prints = [
      { kind: "invoice", label: "Invoices" },
      { kind: "label", label: "Labels" },
    ];
    expect(ids("orders.edit", "orders.settle")).toEqual([
      "/admin/orders/packing-slips?ids=a%2Cb",
      "/admin/orders/invoices?ids=a%2Cb",
      "/admin/orders/labels?ids=a%2Cb",
    ]);
    prints = [];
    expect(ids("orders.view")).toEqual([]);
    expect(ids("orders.edit", "orders.settle")).toEqual([
      "/admin/orders/packing-slips?ids=a%2Cb",
      "settle",
    ]);
  });

  it("reads print ids: bad and double ones go, at most 50 stay", () => {
    expect(parsePrintIds("a,b,a,../x,")).toEqual(["a", "b"]);
    expect(parsePrintIds(undefined)).toEqual([]);
    const many = Array.from({ length: 80 }, (_, n) => `o${n}`).join(",");
    expect(parsePrintIds(many)).toHaveLength(50);
  });
});
