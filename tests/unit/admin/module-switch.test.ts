import { describe, expect, it } from "vitest";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { isSwitchedPage } from "@/lib/admin/modules/is-switched-page";

// Parts whose backend isn't ready stay off (D-312).
describe("ADMIN_MODULES", () => {
  it("empty = every part off; names one by one; all = every part", () => {
    expect(isModuleOn("returns", undefined)).toBe(false);
    expect(isModuleOn("returns", "")).toBe(false);
    expect(isModuleOn("returns", "customers, returns")).toBe(true);
    expect(isModuleOn("returns", "customers")).toBe(false);
    expect(isModuleOn("reports", "all")).toBe(true);
    // Plan 27: only by name until the backend has them.
    expect(isModuleOn("brand", "all")).toBe(false);
    expect(isModuleOn("brand", "all, brand")).toBe(true);
    expect(isModuleOn("bannerVideo", "all")).toBe(false);
  });

  it.each([
    ["/admin/settings/delivery", "settings"],
    ["/admin/invite", "staff"],
    ["/admin/customers/cus_1", "customers"],
    ["/admin/returns/ret_1", "returns"],
    ["/admin/discounts/flash-sales/new", "discounts"],
    ["/admin/content/pages/returns-policy", "content"],
    ["/admin/content/size-guides/mens-shirts", "content"],
    ["/admin/reports/export", "reports"],
    ["/admin/orders/new", "orderDesk"],
    ["/admin/orders/export", "orderDesk"],
    ["/admin/orders/invoices", "billing"],
    ["/admin/billing/payouts/pay_1", "billing"],
    ["/admin/orders/unfinished", "delivery"],
    ["/admin/delivery/parcels", "delivery"],
    ["/admin/suppliers/new", "purchasing"],
    ["/admin/stock/count", "purchasing"],
    ["/admin/products/import", "productTools"],
    ["/admin/collections/col_1", "productTools"],
    ["/admin/media", "media"],
    ["/admin/expenses", "expenses"],
    ["/admin/account", "account"],
  ])("%s exists only with its part on", (path, part) => {
    expect(isSwitchedPage(path, part)).toBe(true);
    expect(isSwitchedPage(path, "")).toBe(false);
    expect(isSwitchedPage(`${path}/more/and/more`, "all")).toBe(false);
  });
});
