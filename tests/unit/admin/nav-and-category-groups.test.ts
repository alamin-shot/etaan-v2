import { describe, expect, it } from "vitest";

import { ADMIN_NAV } from "@/config/admin/nav";
import {
  categoryGroups,
  currentCategoryTab,
} from "@/lib/admin/categories/category-tabs";
import { navSections } from "@/lib/admin/nav-sections";
import type { AdminCategoryRow } from "@/types/api/admin/categories";

const row = (id: string, depth: number): AdminCategoryRow => ({
  id,
  depth,
  name: id,
  kind: "category",
  parentId: null,
  hidden: false,
  scope: "full",
  productCount: 0,
  deletable: true,
});
const tree = [
  row("men", 0),
  row("men/topwear", 1),
  row("men/shirts", 2),
  row("men/polos", 2),
  row("men/bottoms", 1),
  row("women", 0),
];

describe("menu groups (D-310)", () => {
  it("puts the pages under Sell, Catalogue, Shop and System", () => {
    expect(
      navSections(ADMIN_NAV).map(({ group, items }) => [
        group,
        items.map((item) => item.id),
      ]),
    ).toEqual([
      [null, ["overview", "tasks"]],
      [
        "sell",
        [
          "orders",
          "returns",
          "customers",
          "billing",
          "delivery",
          "promotions",
          "expenses",
          "reports",
        ],
      ],
      [
        "catalogue",
        [
          "products",
          "categories",
          "collections",
          "inventory",
          "purchases",
          "suppliers",
        ],
      ],
      ["shop", ["content", "media", "seo"]],
      ["team", ["staff", "roles"]],
      ["system", ["audit", "bin", "settings"]],
    ]);
  });

  it("leaves out a group whose pages the role may not open", () => {
    const items = ADMIN_NAV.filter((item) => item.group !== "shop");
    expect(navSections(items).map(({ group }) => group)).not.toContain("shop");
  });
});

describe("category tabs (D-310)", () => {
  it("?tab= picks a top row; anything else shows the first", () => {
    expect(currentCategoryTab(tree, { tab: "women" }).current?.id).toBe(
      "women",
    );
    expect(currentCategoryTab(tree, { tab: "nope" }).current?.id).toBe("men");
    expect(currentCategoryTab([], {}).current).toBeUndefined();
  });

  it("groups hold the rows under them, up to the next top row", () => {
    expect(
      categoryGroups(tree, "men").map(({ head, rows }) => [
        head.id,
        rows.map(({ id }) => id),
      ]),
    ).toEqual([
      ["men", []],
      ["men/topwear", ["men/shirts", "men/polos"]],
      ["men/bottoms", []],
    ]);
  });
});
