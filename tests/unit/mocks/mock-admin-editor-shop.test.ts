import { describe, expect, it } from "vitest";

import { dataOf, staffSignIn } from "../../helpers/mock-admin";
import { adminCall, liveProduct } from "../../helpers/mock-admin-editor";
import { testRouter } from "../../helpers/mock-router";

describe("editor text on the shop (D-262)", () => {
  it("the description reaches the shop product; it has no SEO text (D-309)", async () => {
    const { tokens } = await staffSignIn("catalog@staff.test");
    const input = await liveProduct(tokens.accessToken, {
      description: "Own words.",
    });
    await adminCall("POST", "/admin/products", tokens.accessToken, input);
    const res = await testRouter({
      method: "GET",
      path: `/catalog/products/${input.slug}`,
    });
    const product = dataOf(res.body);
    expect(product).toMatchObject({ description: "Own words." });
    expect(product).not.toHaveProperty("seoTitle");
  });
});
