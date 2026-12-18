import { describe, expect, it } from "vitest";
import { z } from "zod";

import { freshMock } from "../../helpers/mock-catalog";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import {
  updateCategories,
  updateProducts,
  updateStock,
} from "@/mocks/catalog/save-catalog";
import { skuId } from "@/mocks/helpers/sku-id";
import { availabilitySchema } from "@/validations/api/catalog/availability-schema";
import { categoryTreeSchema } from "@/validations/api/catalog/category-schemas";
import { productIndexSchema } from "@/validations/api/catalog/product-index-schema";

describe("mock catalogue overlay: the shop sees admin edits (A2, plan 17 §2)", () => {
  it("with nothing saved the shop sees the seed: 120 active products", async () => {
    const { store, get } = freshMock();
    const catalog = await loadCatalog(store);
    expect(catalog.products).toHaveLength(120);
    expect(
      catalog.all.every((p) => p.status === "active" && p.version === 1),
    ).toBe(true);
    const index = await get("/catalog/product-index", productIndexSchema);
    expect(index.data).toHaveLength(120);
  });

  it("an archived product leaves the shop (404, index, listings)", async () => {
    const { store, get } = freshMock();
    await updateProducts(store, (all) =>
      all.map((p) =>
        p.slug === "pocket-tee" ? { ...p, status: "archived" } : p,
      ),
    );
    expect(
      (await get("/catalog/products/pocket-tee", z.unknown())).status,
    ).toBe(404);
    const index = await get("/catalog/product-index", productIndexSchema);
    expect(index.data?.some((item) => item.slug === "pocket-tee")).toBe(false);
    expect((await loadCatalog(store)).all).toHaveLength(120);
  });

  it("a new price and saved stock show in availability", async () => {
    const { store, get } = freshMock();
    const [product] = await updateProducts(store, (all) =>
      all.map((p) => (p.slug === "pocket-tee" ? { ...p, price: 99_900 } : p)),
    ).then((all) => all.filter((p) => p.slug === "pocket-tee"));
    if (!product) throw new Error("seed product missing");
    const [colour = "", size = ""] = [product.colours[0], product.sizes[0]];
    await updateStock(store, (stock) => ({
      ...stock,
      [skuId(product.id, colour, size)]: 0,
    }));
    const skus = (
      await get("/catalog/products/pocket-tee/availability", availabilitySchema)
    ).data;
    const sku = skus?.find(
      (item) => item.skuId === skuId(product.id, colour, size),
    );
    expect(sku?.price.amount).toBe(99_900);
    expect(sku?.stock.status).toBe("out");
  });

  it("a renamed category shows in the tree", async () => {
    const { store, get } = freshMock();
    await updateCategories(store, (all) =>
      all.map((c) =>
        c.id === "men/shirts" ? { ...c, name: "Formal shirts" } : c,
      ),
    );
    const tree =
      (await get("/catalog/categories", categoryTreeSchema)).data ?? [];
    const names = tree.flatMap((root) =>
      root.children.flatMap((g) => g.children.map((c) => c.name)),
    );
    expect(names).toContain("Formal shirts");
  });
});
