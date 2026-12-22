import { describe, expect, it } from "vitest";

import { adminGet, dataOf, staffSignIn } from "../../helpers/mock-admin";
import { listProducts } from "../../helpers/mock-admin-products";
import { overviewSchema } from "@/validations/api/admin/overview-schemas";
import { adminProductDetailSchema } from "@/validations/api/admin/product-editor-schemas";

// The four counts above the products list (plan 20 C): each equals the list its card opens.
describe("mock admin products summary", () => {
  it("counts match the filtered lists", async () => {
    const { tokens } = await staffSignIn("viewer@staff.test");
    const total = async (query?: Record<string, string>) =>
      (await listProducts(tokens.accessToken, query)).total;
    const { summary } = await listProducts(tokens.accessToken);
    expect(summary).toEqual({
      total: await total(),
      active: await total({ status: "active" }),
      lowStock: await total({ stock: "low" }),
      outOfStock: await total({ stock: "out" }),
    });
    expect(summary.outOfStock).toBeGreaterThan(0);
  });

  // D-277: one size at or below the product's limit is enough, sold-out sizes don't count.
  it("low stock is any product with at least one low size", async () => {
    const { tokens } = await staffSignIn("viewer@staff.test");
    const token = tokens.accessToken;
    const word = async (id: string) => {
      const { body } = await adminGet(`/admin/products/${id}`, token);
      const { stock, lowStockThreshold } = adminProductDetailSchema.parse(
        dataOf(body),
      );
      const left = stock.map((line) => line.qty).filter((qty) => qty > 0);
      if (left.length === 0) return "out";
      return Math.min(...left) <= lowStockThreshold ? "low" : "in_stock";
    };
    const { items, summary } = await listProducts(token);
    for (const item of items) expect(item.stock).toBe(await word(item.id));
    expect(summary.lowStock).toBeGreaterThan(0);
  });

  it("every product in the overview's low-stock list is counted", async () => {
    const { tokens } = await staffSignIn("viewer@staff.test");
    const low = await listProducts(tokens.accessToken, { stock: "low" });
    const names = [...low.items.map((item) => item.name)];
    for (let page = 2; names.length < low.total; page += 1) {
      const query = { stock: "low", page: String(page) };
      const next = await listProducts(tokens.accessToken, query);
      names.push(...next.items.map((item) => item.name));
    }
    const { body } = await adminGet("/admin/overview", tokens.accessToken, {
      range: "7d",
    });
    const overview = overviewSchema.parse(dataOf(body));
    expect(overview.lowStock.length).toBeGreaterThan(0);
    for (const { name } of overview.lowStock)
      expect(names).toContain(name.split(" · ")[0]);
  });

  it("stay the same when the list is filtered", async () => {
    const { tokens } = await staffSignIn("viewer@staff.test");
    const all = await listProducts(tokens.accessToken);
    const some = await listProducts(tokens.accessToken, { q: "oxford" });
    expect(some.total).toBeLessThan(all.total);
    expect(some.summary).toEqual(all.summary);
  });
});
