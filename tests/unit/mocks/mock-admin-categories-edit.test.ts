import { describe, expect, it } from "vitest";

import { codeOf, dataOf } from "../../helpers/mock-admin";
import { adminCall, newProduct } from "../../helpers/mock-admin-editor";
import {
  create,
  menuLinks,
  text,
  token,
} from "../../helpers/mock-admin-categories";
import type { Detail } from "../../helpers/mock-admin-categories";

describe("categories minimum: edits (L3, D-268)", () => {
  it("show, rename the slug (products move, old path kept), stale saves refused", async () => {
    const t = await token();
    const made = dataOf<Detail>((await create(t)).body);
    const product = await adminCall(
      "POST",
      "/admin/products",
      t,
      newProduct({ categoryId: made.id }),
    );
    expect(product.status).toBe(201);
    const save = (version: number, slug: string, hidden = false) =>
      adminCall("PATCH", `/admin/categories/${made.id}`, t, {
        ...text,
        name: "Linen",
        slug,
        hidden,
        version,
      });
    const moved = dataOf<Detail>((await save(made.version, "linen-new")).body);
    expect(moved).toMatchObject({
      id: "men/linen-new",
      formerPaths: [made.id],
    });
    expect((await menuLinks()).some((l) => l.href === "/c/men/linen-new")).toBe(
      true,
    );
    const { id } = dataOf<{ id: string }>(product.body);
    const read = await adminCall("GET", `/admin/products/${id}`, t);
    expect(dataOf<{ categoryId: string }>(read.body).categoryId).toBe(
      "men/linen-new",
    );
    expect(codeOf((await save(made.version, "linen-x")).body)).toBe(
      "NOT_FOUND",
    );
    const stale = await adminCall(
      "PATCH",
      "/admin/categories/men/linen-new",
      t,
      {
        ...text,
        name: "Linen",
        slug: "linen-new",
        hidden: false,
        version: 1,
      },
    );
    expect(codeOf(stale.body)).toBe("VERSION_CONFLICT");
  });

  it("text rows keep their slug; move swaps neighbours in the menu", async () => {
    const t = await token();
    const men = await adminCall("PATCH", "/admin/categories/men", t, {
      ...text,
      name: "Men",
      slug: "gents",
      hidden: false,
      version: 1,
    });
    expect(men.status).toBe(422);
    const before = (await menuLinks()).map((l) => l.href);
    await adminCall("POST", "/admin/categories/move", t, {
      id: "men/t-shirts",
      direction: "up",
    });
    const after = (await menuLinks()).map((l) => l.href);
    expect(after.indexOf("/c/men/t-shirts")).toBe(
      before.indexOf("/c/men/t-shirts") - 1,
    );
  });
});
