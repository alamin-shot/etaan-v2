import { describe, expect, it } from "vitest";

import { csvSafe } from "@/lib/admin/csv-safe";
import { parseProductParams } from "@/lib/admin/products/parse-product-params";
import { productsCsv } from "@/lib/admin/products/products-csv";
import { productsHref } from "@/lib/admin/products/products-href";
import { persistedAdminUiSchema } from "@/validations/store/persisted-admin-ui-schema";

describe("products list helpers (A2 batch 3)", () => {
  it("CSV cells that a spreadsheet would run as a formula are neutralised", () => {
    expect(csvSafe("=HYPERLINK(1)")).toBe("'=HYPERLINK(1)");
    expect(csvSafe("+1")).toBe("'+1");
    expect(csvSafe("-2")).toBe("'-2");
    expect(csvSafe("@sum")).toBe("'@sum");
    expect(csvSafe("Linen shirt")).toBe("Linen shirt");
  });

  it("the CSV has a header row, whole-Taka prices and quoted commas", () => {
    const csv = productsCsv([
      {
        id: "p1",
        slug: "linen-shirt",
        name: "=Linen, white",
        status: "active",
        price: { amount: 125000, currency: "BDT" },
        compareAtPrice: null,
        category: { id: "men/shirts", name: "Men · Shirts" },
        stock: "low",
        type: "shirt",
        fit: "",
        season: "summer",
        colours: ["white", "blue"],
        sizes: ["M", "L"],
        updatedAt: "2026-12-01T10:00:00.000Z",
      },
    ]);
    const [header, row] = csv.split("\r\n");
    expect(header?.startsWith("id,slug,name,status")).toBe(true);
    expect(row).toContain(`"'=Linen, white"`);
    expect(row).toContain(",1250,,white|blue,M|L,low,");
  });

  it("bad URL values are dropped one by one; links leave out defaults", () => {
    const query = parseProductParams({
      status: "active",
      sort: "nope",
      page: "x",
      q: "shirt",
    });
    expect(query).toEqual({
      status: "active",
      q: "shirt",
      sort: "-updated",
      page: 1,
    });
    expect(productsHref(query, 1)).toBe(
      "/admin/products?q=shirt&status=active",
    );
    expect(productsHref({ sort: "price" }, 3)).toBe(
      "/admin/products?sort=price&page=3",
    );
    expect(productsHref({}, 1)).toBe("/admin/products");
  });

  it("a version 1 saved admin preference gets the default row height", () => {
    expect(persistedAdminUiSchema.parse({ navCollapsed: true })).toEqual({
      navCollapsed: true,
      density: "comfortable",
      shortcuts: true,
    });
    expect(
      persistedAdminUiSchema.parse({ navCollapsed: false, density: "compact" })
        .density,
    ).toBe("compact");
  });
});
