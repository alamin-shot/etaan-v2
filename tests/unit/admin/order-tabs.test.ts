import { describe, expect, it } from "vitest";

import { currentOrderTab, orderTabs } from "@/lib/admin/orders/order-tabs";
import t from "@/messages/en/admin.json";

// Plan 24 batch B, with the "To pack" tab (D-316).
describe("order tabs", () => {
  it("each tab opens the list it counted; other statuses mark none", () => {
    const counts = { toConfirm: 1204, toShip: 2, onTheWay: 0, failed: 1 };
    const tabs = orderTabs(counts, t.orders);
    expect(tabs[0]).toEqual({
      id: "placed",
      label: "To confirm (1,204)",
      href: "/admin/orders?status=placed",
    });
    // The backend doesn't send this number yet.
    expect(tabs[1]).toEqual({
      id: "confirmed",
      label: "To pack",
      href: "/admin/orders?status=confirmed",
    });
    expect(orderTabs({ ...counts, toPack: 3 }, t.orders)[1]?.label).toBe(
      "To pack (3)",
    );
    expect(tabs.at(-1)?.href).toBe("/admin/orders");
    expect(currentOrderTab({})).toBe("all");
    expect(currentOrderTab({ call: "due" })).toBe("call");
    expect(
      orderTabs({ ...counts, toCall: 4 }, t.orders, "Call again").at(-2),
    ).toEqual({
      id: "call",
      label: "Call again (4)",
      href: "/admin/orders?call=due",
    });
    expect(tabs.map((tab) => tab.id)).not.toContain(
      currentOrderTab({ status: "delivered" }),
    );
  });
});
