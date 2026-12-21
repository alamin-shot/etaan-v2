import { describe, expect, it } from "vitest";

import { staffSignIn } from "../../helpers/mock-admin";
import { listProducts } from "../../helpers/mock-admin-products";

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

  it("stay the same when the list is filtered", async () => {
    const { tokens } = await staffSignIn("viewer@staff.test");
    const all = await listProducts(tokens.accessToken);
    const some = await listProducts(tokens.accessToken, { q: "oxford" });
    expect(some.total).toBeLessThan(all.total);
    expect(some.summary).toEqual(all.summary);
  });
});
