import { describe, expect, it } from "vitest";

import { nextSort, pageRange, parseSort } from "@/lib/admin/list/parse-sort";
import { parseTaka, takaText } from "@/lib/money/taka-input";

// A2 batch 2: admin list URL sort, "Showing x–y of n", whole-Taka money entry (D-202).
describe("admin list helpers", () => {
  it("reads and cycles the sort param", () => {
    expect(parseSort(null)).toBeUndefined();
    expect(parseSort("name")).toEqual({ id: "name", direction: "asc" });
    expect(parseSort("-updated")).toEqual({ id: "updated", direction: "desc" });
    expect(parseSort("-")).toBeUndefined();
    expect(nextSort(undefined, "name")).toBe("name");
    expect(nextSort({ id: "name", direction: "asc" }, "name")).toBe("-name");
    expect(nextSort({ id: "name", direction: "desc" }, "name")).toBe("name");
    expect(nextSort({ id: "name", direction: "asc" }, "price")).toBe("price");
  });

  it("works out the shown rows", () => {
    expect(pageRange(1, 50, 312)).toEqual({ from: 1, to: 50 });
    expect(pageRange(7, 50, 312)).toEqual({ from: 301, to: 312 });
    expect(pageRange(1, 50, 0)).toEqual({ from: 0, to: 0 });
  });

  it("turns whole Taka into poisha and back", () => {
    expect(parseTaka("")).toBeNull();
    expect(parseTaka("1250")).toBe(125_000);
    expect(parseTaka("1,250")).toBe(125_000);
    expect(parseTaka("12.5")).toBeUndefined();
    expect(parseTaka("-3")).toBeUndefined();
    expect(parseTaka("12345678")).toBeUndefined();
    expect(takaText(125_000)).toBe("1250");
    expect(takaText(null)).toBe("");
  });
});
