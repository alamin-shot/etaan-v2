import { describe, expect, it } from "vitest";

import { editorGaps } from "@/lib/admin/products/editor-gaps";
import { emptyProductForm } from "@/lib/admin/products/empty-product-form";

const filled = {
  ...emptyProductForm(),
  name: "Polo",
  description: "Soft.",
  productType: "polo",
  categoryId: "men/polos",
  colours: ["white"],
  sizes: ["M"],
  price: 150000,
};

describe("what a product still needs (D-330)", () => {
  it("an empty form needs everything", () => {
    const { save, shop } = editorGaps(emptyProductForm(), false);
    expect(save).toHaveLength(7);
    expect(shop).toEqual(["photos"]);
  });

  it("a draft can be saved without photos; a published product can't", () => {
    expect(editorGaps(filled, false)).toEqual({ save: [], shop: ["photos"] });
    expect(editorGaps({ ...filled, status: "active" }, false).save).toEqual([
      "photos",
    ]);
  });

  it("asks for stock once it can be set and all of it is 0", () => {
    const line = { colour: "white", size: "M" };
    const stock = (qty: string) =>
      editorGaps({ ...filled, stock: [{ ...line, qty }] }, true).shop;
    expect(stock("0")).toContain("stock");
    expect(stock("3")).not.toContain("stock");
  });
});
