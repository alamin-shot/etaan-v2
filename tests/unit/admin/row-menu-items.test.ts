import { describe, expect, it } from "vitest";

import { rowMenuItems } from "@/lib/admin/products/row-menu-items";
import admin from "@/messages/en/admin.json";
import type { ProductTableRow } from "@/types/components/pages/admin-products";
import type { PermissionCode } from "@/types/admin/staff";

const row: ProductTableRow = {
  id: "prd_1",
  slug: "pocket-tee",
  name: "Pocket tee",
  status: "active",
  price: { amount: 99000, currency: "BDT" },
  image: null,
  category: { id: "men/t-shirts", name: "Men · T-shirts" },
  stock: "in_stock",
  skuCount: 5,
  updatedAt: "2026-12-01T00:00:00Z",
  deletable: false,
  priceText: "৳990",
  updated: {
    iso: "2026-12-01T00:00:00Z",
    short: "Dec 1",
    full: "Dec 1, 2026, 6:00 AM",
  },
  eager: false,
};

const ids = (change: Partial<ProductTableRow>, codes: PermissionCode[]) =>
  rowMenuItems(
    { ...row, ...change },
    (code) => codes.includes(code),
    admin.products.rowActions,
  ).map((item) => item.id);

const ALL: PermissionCode[] = [
  "products.edit",
  "products.create",
  "products.delete",
];

// The ⋯ menu of a product row (D-277, D-257).
describe("rowMenuItems", () => {
  it("offers Edit, Duplicate, Archive; Delete only for a never-published draft", () => {
    expect(ids({}, ALL)).toEqual(["edit", "duplicate", "archive"]);
    expect(ids({ status: "draft" }, ALL)).not.toContain("delete");
    expect(ids({ status: "draft", deletable: true }, ALL)).toEqual([
      "edit",
      "duplicate",
      "archive",
      "delete",
    ]);
  });

  it("leaves out Archive for an archived product and what the role may not do", () => {
    expect(ids({ status: "archived" }, ALL)).toEqual(["edit", "duplicate"]);
    expect(ids({ deletable: true }, ["products.edit"])).toEqual([
      "edit",
      "archive",
    ]);
  });
});
