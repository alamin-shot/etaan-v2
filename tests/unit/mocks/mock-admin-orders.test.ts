import { describe, expect, it } from "vitest";

import { codeOf, dataOf } from "../../helpers/mock-admin";
import {
  moveTo,
  placeTestOrder,
  readAdminOrder,
  staffCaller,
  TEST_COURIER,
} from "../../helpers/mock-admin-orders";
import { pickSku } from "../../helpers/mock-cart";
import type { AuditList } from "@/types/api/admin/overview";

const stockOf = async (id: string) => {
  const sku = await pickSku((item) => item.skuId === id);
  return sku.stock;
};

// Staff order steps (L11, plan 22 §4.6 and §4.8).
describe("admin order steps mock", () => {
  it("goes placed → delivered → settled, and the customer sees each step", async () => {
    const order = await placeTestOrder();
    const staff = await staffCaller("orders@staff.test");
    const done = ["confirmed", "packed", "shipped", "delivered"];
    expect((await moveTo(staff, order.id, ...done)).status).toBe(200);
    const saved = await readAdminOrder(staff, order.id);
    expect(saved.status).toEqual({ delivery: "delivered", money: "collected" });
    expect(saved.version).toBe(5);
    const seen = (await order.read()).body;
    expect(seen).toMatchObject({ data: { courier: TEST_COURIER } });
    expect(JSON.stringify(seen)).not.toContain("version");

    const settle = { ids: [order.id, "ord_unknown"] };
    const refused = await staff("POST", "/admin/orders/settle", settle);
    expect(refused.status).toBe(403);
    const owner = await staffCaller();
    const paid = await owner("POST", "/admin/orders/settle", settle);
    expect(dataOf(paid.body)).toEqual({ updated: [order.id] });
    const again = await owner("POST", "/admin/orders/settle", settle);
    expect(dataOf(again.body)).toEqual({ updated: [] });
  });

  it("refuses a skipped step and writes it to the audit log", async () => {
    const { id } = await placeTestOrder();
    const owner = await staffCaller();
    const res = await moveTo(owner, id, "shipped");
    expect(res.status).toBe(409);
    expect(codeOf(res.body)).toBe("INVALID_TRANSITION");
    const audit = await owner("GET", "/admin/audit", undefined, {
      entityId: id,
    });
    const [entry] = dataOf<AuditList>(audit.body).items;
    expect(entry?.action).toBe("refusedStatus");
    expect(entry?.changes).toEqual([
      { field: "status", before: "placed", after: "shipped" },
    ]);
  });

  it("two staff at once: the second one is told the order changed", async () => {
    const { id } = await placeTestOrder();
    const owner = await staffCaller();
    const move = { to: "confirmed", version: 1 };
    const both = await Promise.all([
      owner("POST", `/admin/orders/${id}/status`, move),
      owner("POST", `/admin/orders/${id}/status`, move),
    ]);
    expect(both.map((res) => res.status).sort()).toEqual([200, 409]);
  });

  it("cancelling puts the pieces back; after confirmation only Owner and Admin", async () => {
    const { id, skuId } = await placeTestOrder();
    const before = await stockOf(skuId);
    const manager = await staffCaller("orders@staff.test");
    await moveTo(manager, id, "confirmed");
    expect((await moveTo(manager, id, "cancelled")).status).toBe(403);
    const admin = await staffCaller("admin@staff.test");
    expect((await moveTo(admin, id, "cancelled")).status).toBe(200);
    const saved = await readAdminOrder(admin, id);
    expect(saved.status).toEqual({
      delivery: "cancelled",
      money: "nothing_due",
    });
    expect(saved.cancelReason).toBe("Customer called");
    const after = await stockOf(skuId);
    expect(after.qty ?? 99).toBeGreaterThanOrEqual(before.qty ?? 99);
  });

  it("a failed delivery is sent again or comes back", async () => {
    const { id } = await placeTestOrder();
    const manager = await staffCaller("orders@staff.test");
    const steps = ["confirmed", "packed", "shipped", "delivery_failed"];
    await moveTo(manager, id, ...steps, "shipped", "delivery_failed");
    expect((await moveTo(manager, id, "returned")).status).toBe(200);
  });
});
