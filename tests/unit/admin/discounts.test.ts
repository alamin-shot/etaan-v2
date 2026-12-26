import { describe, expect, it } from "vitest";

import {
  emptyDiscountForm,
  toDiscountWrite,
} from "@/lib/admin/discounts/discount-form";
import { percentOff } from "@/lib/admin/discounts/flash-sale-form";
import { fromMoment, toMoment } from "@/lib/date/moment";
import t from "@/messages/en/admin-discounts.json";
import { createDiscountFormSchema } from "@/validations/admin/discount-form-schemas";
import { discountWriteSchema } from "@/validations/api/admin/discount-schemas";

const NOW = "2026-12-24T18:30:00+06:00";
const form = { ...emptyDiscountForm(NOW), code: "eid15", percent: "15" };
const schema = createDiscountFormSchema(t.errors);
const problems = (changes: object) => {
  const result = schema.safeParse({ ...form, ...changes });
  return result.success
    ? []
    : result.error.issues.map(({ path }) => String(path[0]));
};

describe("discount code form", () => {
  it("becomes a body the API check accepts, in capitals", () => {
    const body = toDiscountWrite(schema.parse(form));
    expect(discountWriteSchema.safeParse(body).success).toBe(true);
    expect(body).toMatchObject({
      code: "EID15",
      value: 15,
      endsAt: null,
      usageLimit: null,
    });
  });

  it("points at the field that is wrong", () => {
    expect(problems({ code: "a b" })).toEqual(["code"]);
    expect(problems({ percent: "91" })).toEqual(["percent"]);
    expect(problems({ kind: "amount", amount: null })).toEqual(["amount"]);
    expect(problems({ usageLimit: "0" })).toEqual(["usageLimit"]);
    const before = { day: "2026-12-23", time: "00:00" };
    expect(problems({ endsAt: before })[0]).toBe("endsAt");
  });

  it("times are Bangladesh times, both ways", () => {
    const moment = toMoment("2026-12-24T12:30:00Z");
    expect(moment).toEqual({ day: "2026-12-24", time: "18:30" });
    const back = new Date(fromMoment(moment) ?? "").toISOString();
    expect(back).toBe("2026-12-24T12:30:00.000Z");
    expect(fromMoment({ day: "", time: "10:00" })).toBeNull();
  });

  it("a percent off is whole Taka, rounded down", () => {
    expect(percentOff(149900, 15)).toBe(127400);
    expect(percentOff(150000, 20)).toBe(120000);
  });
});
