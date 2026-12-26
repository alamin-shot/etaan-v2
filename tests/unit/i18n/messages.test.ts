import { describe, expect, it } from "vitest";

import { MESSAGE_LOADERS } from "@/lib/i18n/message-loaders";
import type { Namespace } from "@/types/i18n/messages";

// Every English dictionary loads and has no empty text (English only, D-238).
function emptyValues(value: unknown): string[] {
  if (typeof value === "string") return value.trim() ? [] : [value];
  if (typeof value !== "object" || value === null) return [];
  return Object.values(value).flatMap(emptyValues);
}

describe("dictionaries", () => {
  const namespaces: Namespace[] = [
    "admin",
    "adminActivity",
    "adminBilling",
    "adminContent",
    "adminCustomers",
    "adminDelivery",
    "adminDiscounts",
    "adminLists",
    "adminOffice",
    "adminOrderDesk",
    "adminProductChanges",
    "adminProductTools",
    "adminPurchasing",
    "adminReports",
    "adminReturns",
    "adminRoles",
    "adminSettings",
    "adminShopMenu",
    "adminStaff",
    "adminStock",
    "adminTools",
    "adminWork",
    "auth",
    "cart",
    "catalog",
    "checkout",
    "common",
    "consent",
    "content",
    "errors",
    "footer",
    "header",
    "menu",
    "orders",
    "product",
    "search",
    "seo",
  ];

  it("the list above covers every loader", () => {
    expect(Object.keys(MESSAGE_LOADERS).sort()).toEqual(namespaces);
  });

  it.each(namespaces)("%s: loads, none empty", async (namespace) => {
    const messages = (await MESSAGE_LOADERS[namespace]()).default;
    expect(Object.keys(messages).length).toBeGreaterThan(0);
    expect(emptyValues(messages)).toEqual([]);
  });
});
