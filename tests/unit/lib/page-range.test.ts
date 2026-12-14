import { describe, expect, it } from "vitest";

import { pageRange, pageRangeCompact } from "@/lib/ui/page-range";

describe("pageRange", () => {
  it("lists every page when there are 7 or fewer", () => {
    expect(pageRange(3, 5)).toEqual([1, 2, 3, 4, 5]);
  });
  it("collapses both sides around the current page", () => {
    expect(pageRange(6, 12)).toEqual([1, "gap", 5, 6, 7, "gap", 12]);
  });
  it("keeps the start full near the first page", () => {
    expect(pageRange(2, 12)).toEqual([1, 2, 3, 4, "gap", 12]);
  });
  it("keeps the end full near the last page", () => {
    expect(pageRange(12, 12)).toEqual([1, "gap", 9, 10, 11, 12]);
  });
});

describe("pageRangeCompact", () => {
  it("keeps first, current and last with gaps", () => {
    expect(pageRangeCompact(6, 12)).toEqual([1, "gap", 6, "gap", 12]);
    expect(pageRangeCompact(2, 12)).toEqual([1, 2, "gap", 12]);
    expect(pageRangeCompact(1, 3)).toEqual([1, "gap", 3]);
    expect(pageRangeCompact(12, 12)).toEqual([1, "gap", 12]);
  });
});
