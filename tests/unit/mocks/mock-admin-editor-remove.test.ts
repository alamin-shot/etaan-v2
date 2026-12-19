import { describe, expect, it } from "vitest";

import { codeOf, dataOf, staffSignIn } from "../../helpers/mock-admin";
import {
  adminCall,
  liveProduct,
  newProduct,
} from "../../helpers/mock-admin-editor";
import { adminProductDetailSchema } from "@/validations/api/admin/product-editor-schemas";

const detail = (body: unknown) => adminProductDetailSchema.parse(dataOf(body));

describe("mock product delete + duplicate (D-262)", () => {
  it("duplicates as a draft copy with -copy, then -copy-2", async () => {
    const { tokens } = await staffSignIn("catalog@staff.test");
    const token = tokens.accessToken;
    const input = await liveProduct(token);
    const source = detail(
      (await adminCall("POST", "/admin/products", token, input)).body,
    );
    const first = await adminCall(
      "POST",
      `/admin/products/${source.id}/duplicate`,
      token,
    );
    expect(first.status).toBe(201);
    expect(detail(first.body)).toMatchObject({
      name: `${input.name} (copy)`,
      slug: `${input.slug}-copy`,
      status: "draft",
      deletable: true,
    });
    const second = detail(
      (await adminCall("POST", `/admin/products/${source.id}/duplicate`, token))
        .body,
    );
    expect(second.slug).toBe(`${input.slug}-copy-2`);
  });

  it("deletes only a never-published draft", async () => {
    const { tokens } = await staffSignIn("catalog@staff.test");
    const token = tokens.accessToken;
    const live = detail(
      (
        await adminCall(
          "POST",
          "/admin/products",
          token,
          await liveProduct(token),
        )
      ).body,
    );
    const refused = await adminCall(
      "DELETE",
      `/admin/products/${live.id}`,
      token,
    );
    expect(codeOf(refused.body)).toBe("NOT_DELETABLE");
    const draft = detail(
      (await adminCall("POST", "/admin/products", token, newProduct())).body,
    );
    expect(
      (await adminCall("DELETE", `/admin/products/${draft.id}`, token)).status,
    ).toBe(204);
    expect(
      (await adminCall("GET", `/admin/products/${draft.id}`, token)).status,
    ).toBe(404);
  });
});
