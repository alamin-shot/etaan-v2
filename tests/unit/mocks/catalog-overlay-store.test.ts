import { writeFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { freshMock } from "../../helpers/mock-catalog";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { updateProducts } from "@/mocks/catalog/save-catalog";

describe("mock catalogue overlay: saving (A2, plan 17 §2)", () => {
  it("saves made at the same time both apply (one at a time per process)", async () => {
    const { store } = freshMock();
    await Promise.all(
      ["pocket-tee", "striped-tee"].map((slug) =>
        updateProducts(store, (all) =>
          all.map((p) =>
            p.slug === slug ? { ...p, version: p.version + 1 } : p,
          ),
        ),
      ),
    );
    const { all } = await loadCatalog(store);
    expect(
      all
        .filter((p) => p.version === 2)
        .map((p) => p.slug)
        .sort(),
    ).toEqual(["pocket-tee", "striped-tee"]);
  });

  it("a broken stored value is ignored: the seed wins", async () => {
    const { dir, store } = freshMock();
    await updateProducts(store, (all) => all);
    const files = ["catalog/products"].map((key) =>
      path.join(dir, `${key}.json`),
    );
    for (const file of files)
      writeFileSync(
        file,
        JSON.stringify({ value: [{ id: 1 }], expiresAt: null }),
      );
    expect((await loadCatalog(store)).products).toHaveLength(120);
  });
});
