import { describe, expect, it } from "vitest";

import { codeOf, dataOf } from "../../helpers/mock-admin";
import {
  moveTo,
  placeTestOrder,
  readAdminOrder,
  staffCaller,
} from "../../helpers/mock-admin-orders";
import { freshTestPhone, TEST_ADDRESS } from "../../helpers/mock-checkout";
import { adminOrderListSchema } from "@/validations/api/admin/order-schemas";
import { overviewSchema } from "@/validations/api/admin/overview-schemas";

type Staff = Awaited<ReturnType<typeof staffCaller>>;
const list = async (staff: Staff, query: Record<string, string>) =>
  adminOrderListSchema.parse(
    dataOf((await staff("GET", "/admin/orders", undefined, query)).body),
  );

// The orders list and one order (L10, plan 22 §4.7).
describe("admin orders mock", () => {
  it("search finds an order by number and by phone; filters narrow the list", async () => {
    const phone = freshTestPhone();
    const { id } = await placeTestOrder(phone);
    const staff = await staffCaller("viewer@staff.test");
    const { number } = await readAdminOrder(staff, id);
    for (const q of [number.toLowerCase(), `0${phone.slice(4)}`, phone]) {
      const found = await list(staff, { q });
      expect(found.items.map((item) => item.id)).toEqual([id]);
    }
    const shipped = await list(staff, { status: "shipped" });
    expect(shipped.items.length).toBeGreaterThan(0);
    expect(shipped.total).toBe(shipped.counts.onTheWay);
    const settled = await list(staff, { payment: "settled", to: "2026-12-01" });
    expect(settled.total).toBeGreaterThan(0);
    const page = await list(staff, { page: "2" });
    expect(page.items).toHaveLength(50);
    const none = await staffCaller("content@staff.test");
    expect((await none("GET", "/admin/orders")).status).toBe(403);
  });

  it("the overview and the list always agree", async () => {
    const owner = await staffCaller();
    const res = await owner("GET", "/admin/overview", undefined, {
      range: "7d",
    });
    const overview = overviewSchema.parse(dataOf(res.body));
    const { from, to } = overview.period;
    const orders = await list(owner, { from, to });
    const shown = overview.kpis.find((kpi) => kpi.key === "orders")?.value;
    expect(shown).toBe(orders.total);
    const all = overview.ordersByStatus.reduce((sum, s) => sum + s.count, 0);
    expect(all).toBe(orders.total);
    expect(overview.recentOrders?.[0]).toEqual(
      (await list(owner, {})).items[0],
    );
    const editor = await staffCaller("content@staff.test");
    const hidden = await editor("GET", "/admin/overview");
    expect(hidden.body).toMatchObject({ data: { recentOrders: null } });
  });

  it("contact: corrected until it ships; a district with another fee is refused", async () => {
    const { id } = await placeTestOrder();
    const staff = await staffCaller("orders@staff.test");
    const save = async (change: object) => {
      const { version } = await readAdminOrder(staff, id);
      const address = { ...TEST_ADDRESS, ...change };
      const body = { version, address };
      return staff("PATCH", `/admin/orders/${id}/contact`, body);
    };
    expect((await save({ name: "Karim Uddin" })).status).toBe(200);
    expect((await readAdminOrder(staff, id)).address.name).toBe("Karim Uddin");
    const far = { divisionCode: "sylhet", districtCode: "sylhet" };
    const refused = await save(far);
    const { pricing } = await readAdminOrder(staff, id);
    if (pricing.delivery.amount > 0) {
      expect(codeOf(refused.body)).toBe("FEE_WOULD_CHANGE");
    }
    await moveTo(staff, id, "confirmed", "packed", "shipped");
    expect(codeOf((await save({ area: "Uttara" })).body)).toBe("ORDER_SHIPPED");
  });

  it("Support adds a note; the customer never sees it", async () => {
    const order = await placeTestOrder();
    const support = await staffCaller("support@staff.test");
    const at = `/admin/orders/${order.id}` as const;
    const note = { text: "Called, no answer" };
    expect((await support("POST", `${at}/notes`, note)).status).toBe(200);
    const saved = await readAdminOrder(support, order.id);
    expect(saved.notes[0]).toMatchObject({ ...note, author: "Sadia Islam" });
    expect(JSON.stringify((await order.read()).body)).not.toContain("Called");
    expect((await moveTo(support, order.id, "confirmed")).status).toBe(403);
  });
});
