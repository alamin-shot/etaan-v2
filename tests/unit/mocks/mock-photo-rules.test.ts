import { describe, expect, it } from "vitest";

import { dataOf, staffSignIn } from "../../helpers/mock-admin";
import { adminCall, newProduct } from "../../helpers/mock-admin-editor";
import { adminProductDetailSchema } from "@/validations/api/admin/product-editor-schemas";

const detail = (body: unknown) => adminProductDetailSchema.parse(dataOf(body));

describe("photo rules (L1, D-264)", () => {
  it("seed products keep their generated photos, two per colour", async () => {
    const { tokens } = await staffSignIn("catalog@staff.test");
    const res = await adminCall(
      "GET",
      "/admin/products/prd_001",
      tokens.accessToken,
    );
    const product = detail(res.body);
    expect(product.photos).toHaveLength(product.colours.length * 2);
    expect(product.photos[0]?.mediaId).toMatch(/^seed_/);
    expect(product.photos[0]?.url).toMatch(/^\/mock\/products\//);
  });

  it("bulk publish leaves a draft without photos as a draft", async () => {
    const { tokens } = await staffSignIn("catalog@staff.test");
    const token = tokens.accessToken;
    const draft = detail(
      (await adminCall("POST", "/admin/products", token, newProduct())).body,
    );
    await adminCall("POST", "/admin/products/bulk", token, {
      action: "publish",
      ids: [draft.id],
    });
    const after = detail(
      (await adminCall("GET", `/admin/products/${draft.id}`, token)).body,
    );
    expect(after.status).toBe("draft");
  });
});
