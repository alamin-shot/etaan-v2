import { describe, expect, it } from "vitest";

import { adminGet, dataOf, staffSignIn } from "../../helpers/mock-admin";
import { listProducts } from "../../helpers/mock-admin-products";
import { ADMIN_PAGE_SIZE } from "@/constants/admin/list";
import {
  productExportSchema,
  productOptionsSchema,
} from "@/validations/api/admin/product-bulk-schemas";

describe("mock admin products list (A2 batch 3)", () => {
  it("lists every product 50 a page, filtered and sorted, to its contract", async () => {
    const { tokens } = await staffSignIn("viewer@staff.test");
    const first = await listProducts(tokens.accessToken);
    expect(first.items).toHaveLength(ADMIN_PAGE_SIZE);
    expect(first.total).toBeGreaterThan(ADMIN_PAGE_SIZE);
    const cheap = await listProducts(tokens.accessToken, { sort: "price" });
    const prices = cheap.items.map((row) => row.price.amount);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
    const { slug } = first.items[0]!;
    const found = await listProducts(tokens.accessToken, { q: slug });
    expect(found.items.map((row) => row.slug)).toContain(slug);
    const shirts = await listProducts(tokens.accessToken, {
      category: "men/shirts",
    });
    expect(shirts.items.every((row) => row.category.id === "men/shirts")).toBe(
      true,
    );
    const bad = await adminGet("/admin/products", tokens.accessToken, {
      sort: "x",
    });
    expect(bad.status).toBe(422);
  });

  it("options list leaf categories with their audience", async () => {
    const { tokens } = await staffSignIn("viewer@staff.test");
    const res = await adminGet("/admin/products/options", tokens.accessToken);
    const options = productOptionsSchema.parse(dataOf(res.body));
    expect(options.categories).toContainEqual({
      value: "men/shirts",
      label: "Men · Shirts",
    });
    expect(options.types.length).toBeGreaterThan(0);
  });

  it("export needs products.export and returns the ticked rows", async () => {
    const viewer = await staffSignIn("viewer@staff.test");
    const denied = await adminGet(
      "/admin/products/export",
      viewer.tokens.accessToken,
    );
    expect(denied.status).toBe(403);
    const { tokens } = await staffSignIn("catalog@staff.test");
    const [a, b] = (await listProducts(tokens.accessToken)).items;
    const res = await adminGet("/admin/products/export", tokens.accessToken, {
      ids: `${a!.id},${b!.id}`,
    });
    const { items } = productExportSchema.parse(dataOf(res.body));
    expect(items.map((row) => row.id).sort()).toEqual([a!.id, b!.id].sort());
  });
});
