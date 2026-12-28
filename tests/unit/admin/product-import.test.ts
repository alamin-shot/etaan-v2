import { describe, expect, it } from "vitest";

import { labelList } from "@/lib/admin/products/label-list";
import { readImport } from "@/lib/admin/products/import/read-import";
import { railQuery } from "@/lib/catalog/rail-query";
import t from "@/messages/en/admin-product-tools.json";
import type { ProductOptions } from "@/types/api/admin/products";

const one = (value: string, label: string) => ({ value, label });
const options: ProductOptions = {
  categories: [],
  types: [one("shirt", "Shirt")],
  seasons: [],
  fits: [one("slim", "Slim fit")],
  editorCategories: [
    { ...one("men/shirts", "Men / Shirts"), sizeSet: "alpha" },
  ],
  ageGroups: [],
  colours: [{ ...one("white", "White"), swatch: "#fff" }],
  sizeSets: { alpha: ["S", "M"] },
};
const HEAD = "Name,category,type,price_taka,colours,sizes,description,fit";
const read = (text: string) =>
  readImport(new File([text], "new.csv"), options, t.import.errors);

// Plan 25 M: products from a CSV file.
describe("product import", () => {
  it("reads a good line, by code or by name", async () => {
    const file = await read(
      `${HEAD}\n'-Oxford,Men / Shirts,SHIRT,"1,500",White,s|M,Soft,slim fit\n`,
    );
    expect(file.error).toBeNull();
    expect(file.lines).toHaveLength(1);
    expect(file.lines[0]?.product).toEqual({
      line: 2,
      name: "-Oxford",
      description: "Soft",
      categoryId: "men/shirts",
      ageGroup: null,
      productType: "shirt",
      fit: "slim",
      season: null,
      colours: ["white"],
      sizes: ["S", "M"],
      price: 150000,
      compareAtPrice: null,
    });
  });

  it("names every problem of a line", async () => {
    const { lines } = await read(`${HEAD}\nA,shoes,hat,12.5,red,XXL,,wide`);
    expect(lines[0]?.product).toBeNull();
    expect(lines[0]?.problems).toEqual([
      "name",
      "description",
      "categoryId",
      "productType",
      "fit",
      "colours",
      "sizes",
      "price",
    ]);
  });

  it("refuses a file it can't use", async () => {
    const { errors } = t.import;
    expect((await read("hello")).error).toBe(errors.unreadable);
    expect((await read(HEAD)).error).toBe(errors.empty);
    expect((await read("name,type\nA,shirt")).error).toContain("category");
    const many = `${HEAD}\n${"A,b,c,1,d,e,f,g\n".repeat(101)}`;
    expect((await read(many)).error).toContain("100");
  });
});

describe("labels and collections", () => {
  it("one label per size, or per piece in stock", () => {
    const stock = [
      { colour: "white", size: "M", qty: 2 },
      { colour: "white", size: "L", qty: 0, barcode: "10000001" },
    ];
    const codes = (perPiece: boolean) =>
      labelList({ id: "polo", stock }, perPiece).labels.map(({ code }) => code);
    expect(codes(false)).toEqual(["polo-white-M", "10000001"]);
    expect(codes(true)).toEqual(["polo-white-M", "polo-white-M"]);
    const none = [{ colour: "white", size: "M", qty: 1, barcode: "" }];
    expect(labelList({ id: "polo", stock: none }, false).labels[0]?.code).toBe(
      "polo-white-M",
    );
    const full = [{ colour: "white", size: "M", qty: 501 }];
    expect(labelList({ id: "polo", stock: full }, true).cut).toBe(true);
  });

  it("a product row shows a collection instead of a category", () => {
    const query = { category: "men", sort: "newest", pageSize: 8 } as const;
    expect(railQuery(query)).toMatchObject({ category: "men" });
    const chosen = railQuery({ ...query, collection: "eid" });
    expect(chosen).toMatchObject({ collection: "eid" });
    expect(chosen).not.toHaveProperty("category");
  });
});
