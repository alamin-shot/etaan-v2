import { describe, expect, it } from "vitest";
import type { z } from "zod";

import { payoutSum } from "@/lib/admin/billing/payout-sum";
import t from "@/messages/en/admin-billing.json";
import {
  createInvoiceSettingsSchema,
  createPaymentFormSchema,
  createPayoutFormSchema,
} from "@/validations/admin/billing-form-schemas";
import { paymentCreateSchema } from "@/validations/api/admin/billing-schemas";

const taka = (amount: number) => ({
  amount: amount * 100,
  currency: "BDT" as const,
});
const first = (schema: z.ZodType, value: object) =>
  schema.safeParse(value).error?.issues[0]?.message;

// Plan 25 K: money written down by hand.
describe("billing", () => {
  it("asks for a number for everything but cash", () => {
    const schema = createPaymentFormSchema(t.errors);
    const cash = { method: "cash", amount: 50000, reference: "", note: "" };
    expect(first(schema, cash)).toBeUndefined();
    expect(first(schema, { ...cash, method: "bkash" })).toBe(
      t.errors.reference,
    );
    expect(first(schema, { ...cash, method: "" })).toBe(t.errors.method);
    expect(first(schema, { ...cash, amount: null })).toBe(t.errors.amount);
  });

  it("refuses paisa and a missing number on the server too", () => {
    const body = { method: "bkash", amount: 50000, note: null, version: 1 };
    const ok = (more: object) =>
      paymentCreateSchema.safeParse({ ...body, ...more }).success;
    expect(ok({ reference: "BKX1" })).toBe(true);
    expect(ok({ reference: null })).toBe(false);
    expect(ok({ reference: "BKX1", amount: 50050 })).toBe(false);
  });

  it("adds up a payout and needs one parcel", () => {
    const parcels = [
      { cash: taka(2000), fee: taka(60) },
      { cash: taka(1000), fee: taka(120) },
    ];
    expect(payoutSum(parcels)).toEqual({
      count: 2,
      cash: 300000,
      fees: 18000,
      expected: 282000,
    });
    const form = {
      paidAt: "2026-12-24",
      received: 1,
      reference: "P1",
      note: "",
    };
    const none = [{ orderId: "a", picked: false }];
    expect(
      first(createPayoutFormSchema(t.errors), { ...form, parcels: none }),
    ).toBe(t.errors.parcels);
  });

  it("knows a BIN and a VAT percent", () => {
    const schema = createInvoiceSettingsSchema(t.errors);
    const ok = (bin: string, vatPercent: string) =>
      schema.safeParse({ bin, vatPercent }).success;
    expect(ok("", "")).toBe(true);
    expect(ok("1234567890123", "7.5")).toBe(true);
    expect(ok("123", "")).toBe(false);
    expect([ok("", "0"), ok("", "101"), ok("", "x")]).toEqual([
      false,
      false,
      false,
    ]);
  });
});
