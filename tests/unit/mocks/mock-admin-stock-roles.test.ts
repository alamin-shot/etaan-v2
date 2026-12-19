import { describe, expect, it } from "vitest";

import { dataOf, staffSignIn } from "../../helpers/mock-admin";
import { adminCall, newProduct } from "../../helpers/mock-admin-editor";

const token = async (email: string) =>
  (await staffSignIn(email)).tokens.accessToken;

describe("who may change stock (L2, D-267)", () => {
  it("order managers may (inventory.edit); viewers may not", async () => {
    const t = await token("catalog@staff.test");
    const { id } = dataOf<{ id: string }>(
      (await adminCall("POST", "/admin/products", t, newProduct())).body,
    );
    const change = { changes: [{ colour: "navy", size: "M", from: 0, to: 7 }] };
    const path = `/admin/products/${id}/stock` as const;
    const as = async (email: string) =>
      (await adminCall("PATCH", path, await token(email), change)).status;
    expect(await as("viewer@staff.test")).toBe(403);
    expect(await as("orders@staff.test")).toBe(200);
  });
});
