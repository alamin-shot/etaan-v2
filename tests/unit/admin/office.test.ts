import { describe, expect, it } from "vitest";

import { OVERVIEW_CARDS } from "@/constants/admin/overview";
import { tagsText, toTags } from "@/lib/admin/customers/tags";
import { notificationHref } from "@/lib/admin/notification-href";
import { cardRows, parseCards } from "@/lib/admin/overview-cards";
import customers from "@/messages/en/admin-customers.json";
import office from "@/messages/en/admin-office.json";
import { createPasswordFormSchema } from "@/validations/admin/account-form-schemas";
import { createCustomerNewSchema } from "@/validations/admin/customer-form-schemas";
import { createExpenseFormSchema } from "@/validations/admin/expense-form-schema";

// Plan 25 N: customers by hand, expenses, my account, the bell and the overview cards.
describe("office", () => {
  it("reads the chosen cards and falls back to all of them", () => {
    expect(parseCards(undefined)).toEqual([...OVERVIEW_CARDS]);
    expect(parseCards("stock.kpis.stock.<b>")).toEqual(["stock", "kpis"]);
    expect(parseCards("nothing")).toEqual([...OVERVIEW_CARDS]);
  });

  it("puts wide cards on their own row and small ones side by side", () => {
    expect(cardRows(["stock", "sizes", "kpis", "orders"])).toEqual([
      ["stock", "sizes"],
      ["kpis"],
      ["orders"],
    ]);
  });

  it("opens the page a notification is about", () => {
    const item = { id: "n", label: "", at: "", unread: true, targetId: "x1" };
    expect(notificationHref({ ...item, kind: "order" })).toBe(
      "/admin/orders/x1",
    );
    expect(notificationHref({ ...item, kind: "payout" })).toBe(
      "/admin/billing/payouts/x1",
    );
  });

  it("tags: once each, no empty ones", () => {
    expect(toTags("friend, wholesale,, friend ")).toEqual([
      "friend",
      "wholesale",
    ]);
    expect(tagsText(["a", "b"])).toBe("a, b");
  });

  it("a customer needs a name and a Bangladeshi mobile number", () => {
    const schema = createCustomerNewSchema(customers.errors);
    const form = { name: "Rima Akter", phone: "", email: "", tags: "" };
    expect(schema.safeParse({ ...form, phone: "01711 000 009" }).success).toBe(
      true,
    );
    expect(schema.safeParse({ ...form, phone: "0271100" }).success).toBe(false);
  });

  it("an expense needs a kind, an amount and a day that has come", () => {
    const schema = createExpenseFormSchema(office.expenses.errors);
    const form = { category: "ads", date: "2026-01-02", amount: 100, note: "" };
    expect(schema.safeParse(form).success).toBe(true);
    for (const wrong of [
      { category: "" },
      { date: "2999-01-01" },
      { amount: 0 },
    ]) {
      expect(schema.safeParse({ ...form, ...wrong }).success).toBe(false);
    }
  });

  it("a new password has 12 characters or more", () => {
    const schema = createPasswordFormSchema(office.account.errors);
    const current = "old";
    expect(schema.safeParse({ current, password: "short" }).success).toBe(
      false,
    );
    expect(
      schema.safeParse({ current, password: "long enough 12" }).success,
    ).toBe(true);
  });
});
