import { describe, expect, it } from "vitest";

import { ITEM_KIND_IDS, ITEM_KINDS } from "@/constants/admin/items";
import { itemHref } from "@/lib/admin/items/item-href";
import { itemMenu } from "@/lib/admin/items/item-menu";
import { allowedActions } from "@/lib/admin/items/item-permission";
import { exportHref } from "@/lib/admin/list/export-href";
import { listPrefsValue, parseListPrefs } from "@/lib/admin/list/list-prefs";
import { listView, panelId } from "@/lib/admin/list/panel-param";
import { keepSort, sortHref } from "@/lib/admin/list/sort-href";
import { favouriteHref } from "@/lib/admin/workspace/favourite-href";
import { without } from "@/lib/without";
import tools from "@/messages/en/admin-tools.json";

describe("list tools (plan 26 A)", () => {
  it("remembers columns and size per list, and drops what it can't read", () => {
    const value = "suppliers:25:spent.last~discounts:100:~nope:25:x";
    const prefs = parseListPrefs(value);
    expect(prefs).toEqual({
      suppliers: { size: 25, hidden: ["spent", "last"] },
      discounts: { size: 100, hidden: [] },
    });
    expect(parseListPrefs(listPrefsValue(prefs))).toEqual(prefs);
    expect(parseListPrefs("suppliers:7:<b>")).toEqual({
      suppliers: { size: 50, hidden: [] },
    });
    expect(parseListPrefs(undefined)).toEqual({});
  });

  it("sorts by a heading and keeps the filters", () => {
    const search = "?q=silk&sort=name";
    const sort = { id: "name", direction: "asc" } as const;
    expect(sortHref({ search, sort }, "name")).toBe("?q=silk&sort=-name");
    expect(sortHref({ search, sort }, "spent")).toContain("spent");
    expect(keepSort("/admin/suppliers?page=2", { search })).toBe(
      "/admin/suppliers?page=2&sort=name",
    );
    expect(keepSort("/admin/suppliers", null)).toBe("/admin/suppliers");
  });

  it("offers only what the role may do", () => {
    expect(allowedActions("suppliers", ["purchases.edit"])).toEqual([
      "on",
      "off",
    ]);
    expect(allowedActions("discounts", ["promotions.delete"])).toEqual([
      "delete",
    ]);
    expect(exportHref("suppliers", "?q=a", ["purchases.export"])).toBe(
      "/admin/export/suppliers?q=a",
    );
    expect(exportHref("suppliers", "", [])).toBeNull();
    expect(exportHref("payments", "", ["billing.export"])).toBeNull();
    expect([...ITEM_KIND_IDS].sort()).toEqual(Object.keys(ITEM_KINDS).sort());
  });

  it("shows switch on or switch off, never both", () => {
    const menu = (active?: boolean) =>
      itemMenu({
        kind: "suppliers",
        row: { id: "1", name: "Silk", opens: true, active },
        actions: ["on", "off", "delete"],
        t: tools.items,
      }).map(({ id }) => id);
    expect(menu(true)).toEqual(["open", "off", "delete"]);
    expect(menu(false)).toEqual(["open", "on", "delete"]);
    expect(menu()).toEqual(["open", "delete"]);
  });

  it("keeps the quick view out of the list's own view", () => {
    expect(panelId({ panel: "ord_1" })).toBe("ord_1");
    expect(panelId({ panel: "../x" })).toBeNull();
    expect(listView(new URLSearchParams("q=a&panel=1"))).toBe("q=a");
  });

  it("links only inside the admin", () => {
    expect(itemHref("purchases", "p1")).toBe("/admin/purchases/p1");
    expect(itemHref("expenses", "x")).toBe("/admin/expenses");
    expect(itemHref("something", "x")).toBeNull();
    expect(favouriteHref("/admin/orders?status=new")).toBe(
      "/admin/orders?status=new",
    );
    expect(favouriteHref("https://evil.test")).toMatch(/^\/admin\//);
    expect(without({ a: 1, b: 2 }, "b")).toEqual({ a: 1 });
  });
});
