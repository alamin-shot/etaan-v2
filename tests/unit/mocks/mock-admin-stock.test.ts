import { describe, expect, it } from "vitest";

import { codeOf, dataOf, staffSignIn } from "../../helpers/mock-admin";
import { adminCall, liveProduct } from "../../helpers/mock-admin-editor";
import { testRouter } from "../../helpers/mock-router";

type Line = { colour: string; size: string; qty: number };
type Detail = {
  id: string;
  slug: string;
  version: number;
  stock: Line[];
  lowStockThreshold: number;
};
type Sku = { skuId: string; stock: { status: string; qty?: number } };

const token = async (email: string) =>
  (await staffSignIn(email)).tokens.accessToken;

const availability = async (slug: string, id: string, sku: string) => {
  const res = await testRouter({
    method: "GET",
    path: `/catalog/products/${slug}/availability`,
  });
  return dataOf<Sku[]>(res.body).find((s) => s.skuId === `${id}-${sku}`);
};

describe("stock per SKU (L2, D-267)", () => {
  it("a new product starts at 0 with threshold 5; a checked set saves, a stale one doesn't", async () => {
    const t = await token("catalog@staff.test");
    const created = await adminCall("POST", "/admin/products", t, {
      ...(await liveProduct(t)),
    });
    const p = dataOf<Detail>(created.body);
    expect(p.lowStockThreshold).toBe(5);
    expect(p.stock.every((line) => line.qty === 0)).toBe(true);
    expect(await availability(p.slug, p.id, "white-M")).toMatchObject({
      stock: { status: "out" },
    });

    const path = `/admin/products/${p.id}/stock` as const;
    const set = (from: number, to: number, size = "M") =>
      adminCall("PATCH", path, t, {
        changes: [{ colour: "white", size, from, to }],
      });
    const saved = await set(0, 2);
    expect(saved.status).toBe(200);
    expect(dataOf<{ stock: Line[] }>(saved.body).stock).toContainEqual({
      colour: "white",
      size: "M",
      qty: 2,
    });
    expect(await availability(p.slug, p.id, "white-M")).toMatchObject({
      stock: { status: "low", qty: 2 },
    });

    const stale = await set(0, 9);
    expect(stale.status).toBe(409);
    expect(codeOf(stale.body)).toBe("STOCK_CHANGED");
    expect((await availability(p.slug, p.id, "white-M"))?.stock.qty).toBe(2);
    expect((await set(0, 1, "XS")).status).toBe(422);
  });

  it("the threshold decides low; added colours start at 0; the product version is untouched", async () => {
    const t = await token("catalog@staff.test");
    const body = await liveProduct(t);
    const p = dataOf<Detail>(
      (await adminCall("POST", "/admin/products", t, body)).body,
    );
    const path = `/admin/products/${p.id}/stock` as const;
    await adminCall("PATCH", path, t, {
      changes: [{ colour: "navy", size: "L", from: 0, to: 4 }],
    });
    const updated = await adminCall("PATCH", `/admin/products/${p.id}`, t, {
      ...body,
      lowStockThreshold: 3,
      version: p.version,
    });
    expect(updated.status).toBe(200);
    const after = dataOf<Detail>(updated.body);
    expect(after.stock).toContainEqual({ colour: "navy", size: "L", qty: 4 });
    expect(await availability(p.slug, p.id, "navy-L")).toEqual(
      expect.objectContaining({ stock: { status: "in_stock" } }),
    );
  });
});
