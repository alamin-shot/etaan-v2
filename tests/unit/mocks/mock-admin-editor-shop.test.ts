import { describe, expect, it } from "vitest";

import { dataOf, staffSignIn } from "../../helpers/mock-admin";
import { adminCall, liveProduct } from "../../helpers/mock-admin-editor";
import { testRouter } from "../../helpers/mock-router";

describe("editor text on the shop (D-262)", () => {
  it("SEO text and the description reach the shop product", async () => {
    const { tokens } = await staffSignIn("catalog@staff.test");
    const input = await liveProduct(tokens.accessToken, {
      seoTitle: "Best shirt",
      description: "Own words.",
    });
    await adminCall("POST", "/admin/products", tokens.accessToken, input);
    const res = await testRouter({
      method: "GET",
      path: `/catalog/products/${input.slug}`,
    });
    expect(dataOf(res.body)).toMatchObject({
      seoTitle: "Best shirt",
      description: "Own words.",
    });
  });
});
