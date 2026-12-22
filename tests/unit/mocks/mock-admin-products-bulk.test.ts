import { describe, expect, it } from "vitest";

import {
  adminGet,
  codeOf,
  dataOf,
  staffSignIn,
} from "../../helpers/mock-admin";
import { bulkProducts, listProducts } from "../../helpers/mock-admin-products";
import { productBulkResultSchema } from "@/validations/api/admin/product-bulk-schemas";

describe("mock admin products bulk actions (A2 batch 3)", () => {
  it("bulk needs products.edit; archive then publish bumps version, audits, skips no-ops", async () => {
    const viewer = await staffSignIn("viewer@staff.test");
    const denied = await bulkProducts(viewer.tokens.accessToken, {
      action: "archive",
      ids: ["x"],
    });
    expect(codeOf(denied.body)).toBe("FORBIDDEN");
    const { tokens } = await staffSignIn("catalog@staff.test");
    const [a, b] = (
      await listProducts(tokens.accessToken, { status: "active" })
    ).items;
    const ids = [a!.id, b!.id];
    const archived = productBulkResultSchema.parse(
      dataOf(
        (await bulkProducts(tokens.accessToken, { action: "archive", ids }))
          .body,
      ),
    );
    expect(archived.updated.map((p) => p.id).sort()).toEqual([...ids].sort());
    const again = await bulkProducts(tokens.accessToken, {
      action: "archive",
      ids,
    });
    expect(dataOf(again.body)).toEqual({ updated: [] });
    const rows = await listProducts(tokens.accessToken, {
      status: "archived",
      q: a!.slug,
    });
    expect(rows.items[0]?.updatedAt).not.toBe(a!.updatedAt);
    await bulkProducts(tokens.accessToken, { action: "publish", ids });
    const owner = await staffSignIn();
    const audit = await adminGet("/admin/audit", owner.tokens.accessToken, {
      entity: "product",
    });
    expect(JSON.stringify(dataOf(audit.body))).toContain(a!.name);
  });

  it("setCategory moves products and rejects unknown categories", async () => {
    const { tokens } = await staffSignIn("catalog@staff.test");
    const [row] = (
      await listProducts(tokens.accessToken, { category: "men/shirts" })
    ).items;
    // An unknown one, and an age group: nothing can be filed under Boys (D-288).
    for (const categoryId of ["men/nope", "juniors/boys"]) {
      const refused = await bulkProducts(tokens.accessToken, {
        action: "setCategory",
        ids: [row!.id],
        categoryId,
      });
      expect(refused.status).toBe(422);
    }
    await bulkProducts(tokens.accessToken, {
      action: "setCategory",
      ids: [row!.id],
      categoryId: "women/tops",
    });
    const moved = await listProducts(tokens.accessToken, { q: row!.slug });
    expect(moved.items[0]?.category.id).toBe("women/tops");
  });
});
