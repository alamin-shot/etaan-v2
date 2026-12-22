import { describe, expect, it } from "vitest";

import { DISTRICTS } from "@/constants/geo/districts";
import { DIVISIONS } from "@/constants/geo/divisions";
import { findDistrict, regionName } from "@/lib/geo/find-district";
import { districtOptions } from "@/lib/geo/region-options";

// Bangladesh: 8 divisions, 64 districts, each district in one division (D-081).
describe("divisions and districts", () => {
  it("lists all of them once, each with a real division", () => {
    expect(DIVISIONS).toHaveLength(8);
    expect(DISTRICTS).toHaveLength(64);
    expect(new Set(DISTRICTS.map((item) => item.code)).size).toBe(64);
    for (const { code } of DIVISIONS) {
      expect(districtOptions(code).length).toBeGreaterThan(0);
    }
    const all = DIVISIONS.flatMap(({ code }) => districtOptions(code));
    expect(all).toHaveLength(64);
  });

  it("a district only counts in its own division", () => {
    expect(findDistrict("dhaka", "gazipur")?.name).toBe("Gazipur");
    expect(findDistrict("khulna", "gazipur")).toBeUndefined();
    expect(regionName("dhaka", "gazipur")).toBe("Gazipur, Dhaka");
    expect(regionName("dhaka", "dhaka")).toBe("Dhaka");
  });
});
