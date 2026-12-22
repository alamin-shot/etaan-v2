import { describe, expect, it } from "vitest";

import { codeOf, dataOf } from "../../helpers/mock-admin";
import { post, signIn } from "../../helpers/mock-auth";
import { cartCall } from "../../helpers/mock-cart";
import { plainSku } from "../../helpers/mock-checkout";
import { testRouter } from "../../helpers/mock-router";
import type { Cart } from "@/types/api/cart";
import type { DataSourceRequest } from "@/types/data-source/request";

// The device's bag joins the customer's at sign-in (L6, D-076).
describe("cart merge", () => {
  const asCustomer = (
    token: string,
    session: string,
    method: "GET" | "POST" | "PATCH",
    path: DataSourceRequest["path"],
    body?: object,
  ) =>
    testRouter({
      method,
      path,
      body,
      headers: {
        "x-cart-session": session,
        authorization: `Bearer ${token}`,
      },
    });

  it("adds up, lowers what is too much with a note, and never adds twice", async () => {
    const { skuId } = await plainSku();
    const { accessToken } = await signIn();
    const guest = crypto.randomUUID();
    const item = { skuId, qty: 6 };
    await asCustomer(accessToken, guest, "POST", "/cart/items", item);
    await cartCall(guest, "POST", "/cart/items", item);

    const merge = async () =>
      dataOf<Cart>(
        (await asCustomer(accessToken, guest, "POST", "/cart/merge")).body,
      );
    const merged = await merge();
    expect(merged.lines).toHaveLength(1);
    expect(merged.lines[0]?.qty).toBe(10);
    expect(merged.warnings).toEqual([
      { code: "QTY_REDUCED", lineId: skuId, requested: 12, applied: 10 },
    ]);
    expect((await merge()).lines[0]?.qty).toBe(10);
    const left = await cartCall(guest, "GET", "/cart");
    expect(dataOf<Cart>(left.body).lines).toEqual([]);

    // Changing the line settles the note.
    const path = `/cart/items/${skuId}` as const;
    const changed = await asCustomer(accessToken, guest, "PATCH", path, {
      qty: 2,
    });
    expect(dataOf<Cart>(changed.body).warnings).toEqual([]);
  });

  it("needs a signed-in customer", async () => {
    const res = await cartCall(crypto.randomUUID(), "POST", "/cart/merge");
    expect(codeOf(res.body)).toBe("UNAUTHENTICATED");
    expect((await post("/cart/merge", {})).status).toBe(422);
  });
});
