import { describe, expect, it } from "vitest";

import { codeOf, dataOf } from "../../helpers/mock-admin";
import { adminCall } from "../../helpers/mock-admin-editor";
import {
  create,
  menuLinks,
  text,
  token,
} from "../../helpers/mock-admin-categories";
import type { Detail, Row } from "../../helpers/mock-admin-categories";

describe("categories minimum (L3, D-268)", () => {
  it("lists the tree; only shop categories are 'full'", async () => {
    const res = await adminCall(
      "GET",
      "/admin/categories",
      await token("viewer@staff.test"),
    );
    const rows = dataOf<{ items: Row[] }>(res.body).items;
    expect(rows[0]?.id).toBe("men");
    expect(rows.find((r) => r.id === "men/shirts")?.scope).toBe("full");
    expect(rows.find((r) => r.id === "juniors/boys")?.scope).toBe("text");
    expect(rows.find((r) => r.id === "men/shirts")?.deletable).toBe(false);
  });

  it("creates hidden; a taken slug or a non-group parent is refused; empty ones delete", async () => {
    const t = await token();
    const made = dataOf<Detail>((await create(t, "linen-a")).body);
    expect(made).toMatchObject({
      id: "men/linen-a",
      hidden: true,
      deletable: true,
    });
    expect((await menuLinks()).some((l) => l.href === "/c/men/linen-a")).toBe(
      false,
    );
    expect(codeOf((await create(t, "shirts")).body)).toBe("SLUG_TAKEN");
    // "admin" is the staff console's address (D-269).
    expect((await create(t, "admin")).status).toBe(422);
    const badParent = await adminCall("POST", "/admin/categories", t, {
      ...text,
      parentId: "men/shirts",
      name: "X",
      slug: "x-1",
      sizeSet: "men-tops",
    });
    expect(badParent.status).toBe(422);
    expect(
      (await adminCall("DELETE", "/admin/categories/men/shirts", t)).status,
    ).toBe(409);
    expect(
      (await adminCall("DELETE", "/admin/categories/men/linen-a", t)).status,
    ).toBe(204);
  });
});
