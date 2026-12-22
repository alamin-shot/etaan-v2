import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { checkCatalogItem } from "@/lib/proxy/check-catalog-item";

const memory = vi.hoisted(() => ({
  productIndexMemory: { current: vi.fn(), recheck: vi.fn() },
  categoryTreeMemory: { current: vi.fn(), recheck: vi.fn() },
}));
vi.mock("@/services/catalog/catalog-memory", () => memory);

const check = (path: string) =>
  checkCatalogItem(new NextRequest(`http://localhost${path}`));
const product = (slug: string, ...formerSlugs: string[]) => ({
  slug,
  updatedAt: "2026-12-22T10:00:00+06:00",
  formerSlugs,
});
const { productIndexMemory: products, categoryTreeMemory: tree } = memory;
const men = (leaf: string, ...formerPaths: string[]) => [
  {
    path: ["men"],
    children: [{ path: ["men", leaf], formerPaths, children: [] }],
  },
];

beforeEach(() => {
  products.current.mockReset().mockResolvedValue([product("shirt", "blouse")]);
  products.recheck.mockReset().mockResolvedValue([product("shirt", "blouse")]);
  tree.current.mockReset().mockResolvedValue(men("linen", "men/flax"));
  tree.recheck.mockReset().mockResolvedValue(men("linen", "men/flax"));
});

describe("checkCatalogItem (D-219, D-262, D-299)", () => {
  it("known addresses exist, former ones are moved", async () => {
    expect(await check("/p/shirt")).toEqual({ kind: "exists" });
    expect(await check("/p/blouse")).toEqual({
      kind: "moved",
      to: "/p/shirt",
    });
    expect(await check("/c/men/linen/")).toEqual({ kind: "exists" });
    expect(await check("/c/men/flax")).toEqual({
      kind: "moved",
      to: "/c/men/linen",
    });
    expect(products.recheck).not.toHaveBeenCalled();
  });

  it("a product added a moment ago is found in a newer list", async () => {
    products.recheck.mockResolvedValue([product("brand-new")]);
    expect(await check("/p/brand-new")).toEqual({ kind: "exists" });
  });

  it("unknown is missing; a badly written address is missing without asking", async () => {
    expect(await check("/p/nothing-here")).toEqual({ kind: "missing" });
    expect(await check("/c/men/nothing")).toEqual({ kind: "missing" });
    products.current.mockClear();
    expect(await check("/p/Bad_Slug")).toEqual({ kind: "missing" });
    expect(products.current).not.toHaveBeenCalled();
  });

  it("no list at all (backend down) counts as exists; other pages are not checked", async () => {
    products.current.mockResolvedValue(null);
    expect(await check("/p/anything")).toEqual({ kind: "exists" });
    expect(await check("/faq")).toEqual({ kind: "exists" });
  });
});
