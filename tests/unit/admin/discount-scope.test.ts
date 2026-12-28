import { describe, expect, it } from "vitest";

import {
  emptyDiscountForm,
  promoFields,
  toDiscountWrite,
} from "@/lib/admin/discounts/discount-form";
import { discountWriteSchema } from "@/validations/api/admin/discount-schemas";
import { createDiscountFormSchema } from "@/validations/admin/discount-form-schemas";
import discounts from "@/messages/en/admin-discounts.json";

const base = {
  ...emptyDiscountForm("2026-12-28T10:00:00+06:00"),
  code: "EID15",
  percent: "15",
};
const { scope, banner } = promoFields(null, ["men", "women"]);
if (!scope || !banner) throw new Error("no fields");
const schema = createDiscountFormSchema(discounts.errors);
const categories = [
  { id: "men", chosen: true },
  { id: "women", chosen: false },
];
const chosen = { ...scope, type: "categories" as const, categories };

describe("what a code works on", () => {
  it("sends nothing while the backend doesn't have the fields", () => {
    const body = toDiscountWrite({ ...base, ...promoFields(null, null) });
    expect(body).toMatchObject({ scope: undefined, banner: undefined });
    expect(discountWriteSchema.safeParse(body).success).toBe(true);
  });

  it("sends the chosen categories; free delivery is for the whole shop", () => {
    const form = { ...base, scope: chosen, banner };
    const body = toDiscountWrite(schema.parse(form));
    expect(body.scope).toEqual({ type: "categories", ids: ["men"] });
    expect(body.banner).toBeNull();
    expect(discountWriteSchema.safeParse(body).success).toBe(true);
    const free = toDiscountWrite({ ...form, kind: "free_delivery" });
    expect(free.scope).toEqual({ type: "all", ids: [] });
  });

  it("asks for a product, a category and the second picture", () => {
    const image = { mediaId: "", url: "/a", width: 1, height: 1, alt: "A" };
    const paths = (changes: object) =>
      schema
        .safeParse({ ...base, scope, banner, ...changes })
        .error?.issues.map(({ path }) => path.join("."));
    expect(paths({ scope: { ...scope, type: "products" } })).toEqual([
      "scope.products",
    ]);
    expect(paths({ scope: { ...scope, type: "categories" } })).toEqual([
      "scope.categories",
    ]);
    expect(paths({ banner: { ...banner, desktopImage: image } })).toEqual([
      "banner.mobileImage",
      "banner.href",
    ]);
  });
});
