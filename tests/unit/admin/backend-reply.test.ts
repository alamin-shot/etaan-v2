import { describe, expect, it } from "vitest";

import { toGuideForm, withGuideValues } from "@/lib/admin/content/guide-form";
import { adminSizeGuideSchema } from "@/validations/api/admin/content-schemas";
import { sizeGuideSchema } from "@/validations/api/catalog/size-guide-schemas";
import { storedAddressSchema } from "@/validations/api/checkout/address-schema";

const guide = {
  id: "shirts",
  title: "Shirts",
  diagram: "top",
  measurements: [{ point: "chest", label: "Chest", howTo: "Around." }],
  sizes: [{ code: "M", label: "M", cm: [0] }],
  version: 1,
};

describe("what the backend's reply of 2026-12-26 brought (D-332)", () => {
  it("staff see a size that isn't measured as an empty box, and it stays 0", () => {
    const read = adminSizeGuideSchema.parse(guide);
    const form = toGuideForm(read, []);
    expect(form.sizes[0]?.cm).toEqual([{ value: "" }]);
    expect(withGuideValues(read, form).sizes[0]?.cm).toEqual([0]);
    expect(sizeGuideSchema.safeParse(guide).success).toBe(false);
  });

  it("an order whose customer was erased can still be read", () => {
    const empty = {
      name: "",
      phone: "",
      email: null,
      divisionCode: "",
      districtCode: "",
      area: "",
      street: "",
      note: "",
    };
    expect(storedAddressSchema.safeParse(empty).success).toBe(true);
  });
});
