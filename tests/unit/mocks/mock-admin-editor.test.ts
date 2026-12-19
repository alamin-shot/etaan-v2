import { describe, expect, it } from "vitest";

import { codeOf, dataOf, staffSignIn } from "../../helpers/mock-admin";
import { adminCall, newProduct } from "../../helpers/mock-admin-editor";
import { photosFor } from "../../helpers/mock-media";
import { testRouter } from "../../helpers/mock-router";
import { adminProductDetailSchema } from "@/validations/api/admin/product-editor-schemas";
import { productIndexSchema } from "@/validations/api/catalog/product-index-schema";

const detail = (body: unknown) => adminProductDetailSchema.parse(dataOf(body));

describe("mock product editor (A2 batch 4, D-262)", () => {
  it("creates a never-published draft, reads it back, refuses a taken slug or bad choice", async () => {
    const { tokens } = await staffSignIn("catalog@staff.test");
    const token = tokens.accessToken;
    const input = newProduct();
    const created = await adminCall("POST", "/admin/products", token, input);
    expect(created.status).toBe(201);
    const product = detail(created.body);
    expect(product).toMatchObject({
      version: 1,
      deletable: true,
      status: "draft",
    });
    const read = await adminCall("GET", `/admin/products/${product.id}`, token);
    expect(detail(read.body).slug).toBe(input.slug);
    const taken = await adminCall(
      "POST",
      "/admin/products",
      token,
      newProduct({ slug: input.slug }),
    );
    expect(codeOf(taken.body)).toBe("SLUG_TAKEN");
    const badSize = await adminCall(
      "POST",
      "/admin/products",
      token,
      newProduct({ sizes: ["30"] }),
    );
    expect(badSize.status).toBe(422);
    const viewer = await staffSignIn("viewer@staff.test");
    const denied = await adminCall(
      "POST",
      "/admin/products",
      viewer.tokens.accessToken,
      newProduct(),
    );
    expect(denied.status).toBe(403);
  });

  it("a save from an old version is refused; publish + slug change keeps the old slug", async () => {
    const { tokens } = await staffSignIn("catalog@staff.test");
    const token = tokens.accessToken;
    const fields = newProduct();
    const { id, version } = detail(
      (await adminCall("POST", "/admin/products", token, fields)).body,
    );
    const photos = await photosFor(token, fields.colours);
    const live = await adminCall("PATCH", `/admin/products/${id}`, token, {
      ...fields,
      photos,
      version,
      status: "active",
    });
    const published = detail(live.body);
    expect(published).toMatchObject({
      version: 2,
      deletable: false,
      formerSlugs: [],
    });
    const stale = await adminCall("PATCH", `/admin/products/${id}`, token, {
      ...fields,
      version,
    });
    expect(codeOf(stale.body)).toBe("VERSION_CONFLICT");
    const moved = await adminCall("PATCH", `/admin/products/${id}`, token, {
      ...fields,
      photos,
      status: "active",
      slug: `${fields.slug}-new`,
      version: 2,
    });
    expect(detail(moved.body).formerSlugs).toEqual([fields.slug]);
    const index = productIndexSchema.parse(
      dataOf(
        (await testRouter({ method: "GET", path: "/catalog/product-index" }))
          .body,
      ),
    );
    expect(
      index.find((item) => item.slug === `${fields.slug}-new`)?.formerSlugs,
    ).toEqual([fields.slug]);
  });
});
