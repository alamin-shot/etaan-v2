import { describe, expect, it } from "vitest";

import {
  emptyReturnForm,
  toReturnCreate,
} from "@/lib/admin/returns/return-lines";
import { returnSteps, stepPermission } from "@/lib/admin/returns/return-steps";
import type { AdminReturn } from "@/types/api/admin/returns";
import type { ReturnFormValues } from "@/types/forms/admin-return";

const refund = (status: "requested" | "approved" | "rejected") => ({
  amount: { amount: 150000, currency: "BDT" as const },
  method: "cash" as const,
  number: null,
  status,
  requestedBy: "Mina",
  decidedBy: null,
  reference: null,
  paidAt: null,
});
const steps = (
  status: AdminReturn["status"],
  kind: AdminReturn["kind"] = "return",
  money: AdminReturn["refund"] = null,
) => returnSteps({ status, kind, refund: money });

describe("next steps of a return (BACKEND-ADMIN §6)", () => {
  it("follows the case", () => {
    expect(steps("open")).toEqual(["receive", "cancel"]);
    expect(steps("received")).toEqual(["refund"]);
    expect(steps("received", "exchange")).toEqual(["exchange", "refund"]);
    expect(steps("refunding", "return", refund("requested"))).toEqual([
      "decide",
    ]);
    expect(steps("refunding", "return", refund("approved"))).toEqual(["paid"]);
    expect(steps("done")).toEqual([]);
    expect(steps("cancelled")).toEqual([]);
  });

  it("only the owner and admins decide about money", () => {
    expect(stepPermission("decide")).toBe("returns.approve");
    expect(stepPermission("refund")).toBe("returns.edit");
  });
});

describe("a new return", () => {
  const lineOf = (lineId: string, picked: boolean) => ({
    lineId,
    picked,
    qty: "2",
    reason: "size" as const,
    newSkuId: "sku-9",
  });
  const values: ReturnFormValues = {
    ...emptyReturnForm([]),
    note: "Too small",
    lines: [lineOf("a", true), lineOf("b", false)],
  };

  it("sends ticked items only, with a new item only for an exchange", () => {
    expect(toReturnCreate("ord_1", values)).toEqual({
      orderId: "ord_1",
      kind: "return",
      note: "Too small",
      lines: [{ lineId: "a", qty: 2, reason: "size" }],
    });
    const { lines } = toReturnCreate("ord_1", { ...values, kind: "exchange" });
    expect(lines).toEqual([
      { lineId: "a", qty: 2, reason: "size", newSkuId: "sku-9" },
    ]);
  });
});
