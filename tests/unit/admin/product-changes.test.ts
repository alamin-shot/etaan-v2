import { describe, expect, it } from "vitest";

import { permissionsForRole } from "@/lib/admin/permissions-for-role";
import {
  changeWords,
  EMPTY_CHANGE,
  toProductChange,
} from "@/lib/admin/products/product-change";
import t from "@/messages/en/admin-product-changes.json";
import { createProductChangeSchema } from "@/validations/admin/product-change-form-schemas";

const base = { ...EMPTY_CHANGE, reason: "Season" };

describe("many products at once (plan 26 D)", () => {
  it("turns the form into the change and says it in words", () => {
    const down = toProductChange({
      ...base,
      kind: "price",
      direction: "down",
      percent: "15",
    });
    expect(down).toEqual({
      kind: "price",
      step: { by: "percent", value: -15 },
    });
    expect(down && changeWords(down, null, t.words)).toBe("Prices down 15%");
    const up = toProductChange({
      ...base,
      kind: "price",
      unit: "amount",
      amount: 5_000,
    });
    expect(up).toEqual({ kind: "price", step: { by: "amount", value: 5_000 } });
    expect(up && changeWords(up, null, t.words)).toContain("50");
    expect(toProductChange(base)).toBeNull();
  });

  it("checks only the fields of the chosen change", () => {
    const schema = createProductChangeSchema(t.errors);
    const check = (more: Partial<typeof base>) =>
      schema.safeParse({ ...base, ...more }).success;
    expect(check({ kind: "endSale" })).toBe(true);
    expect(check({ kind: "endSale", reason: " " })).toBe(false);
    expect(check({ kind: "sale", percent: "90" })).toBe(true);
    expect(check({ kind: "sale", percent: "91" })).toBe(false);
    expect(check({ kind: "price", percent: "91" })).toBe(true);
    expect(check({ kind: "price", percent: "91", direction: "down" })).toBe(
      false,
    );
    expect(check({ kind: "collection" })).toBe(false);
  });

  it("only Owner and Admin change many", () => {
    expect(permissionsForRole("admin")).toContain("products.approve");
    expect(permissionsForRole("catalogManager")).not.toContain(
      "products.approve",
    );
  });
});
