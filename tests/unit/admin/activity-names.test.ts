import { afterEach, describe, expect, it, vi } from "vitest";

import {
  AUDIT_ENTITIES,
  AUDIT_MODULE_ENTITIES,
} from "@/constants/admin/activity";
import { entityOptions } from "@/lib/admin/activity/activity-filters";
import { fieldName } from "@/lib/admin/activity/field-name";
import t from "@/messages/en/admin-activity.json";

// The fields the backend sends per kind (its list of 28 December, D-342).
const SENT = {
  order: "items discount discountReason total source call tags assignee note",
  return: "kind method amount reason restocked exchangeOrder order",
  payment: "amount method reason reversed",
  payout: "expected received parcels explanation",
  discount:
    "code kind value maxDiscount minSpend startsAt endsAt usageLimit perPhoneLimit excludeSaleItems active scope banner",
  flashSale: "startsAt endsAt perCustomerLimit items banner title",
  product:
    "category ageGroup lowStockThreshold photos details care modelInfo publishAt barcodes cost collection reason",
  category:
    "path seoTitle seoDescription imageMediaId imageAlt productsInFront",
  collection: "active products",
  content: "text active sections messages href label top columns sale title",
  sizeGuide: "diagram measurements title",
  setting:
    "phone email address openingHours facebook instagram youtube tiktok logo icon bin vatPercent freeShippingThreshold codMaxAmount items",
  courier: "phone trackingLink feeInside feeOutside active",
  supplier: "phone trackingLink feeInside feeOutside active",
  purchase: "pieces day amount category active",
  expense: "pieces day amount category active",
  staff: "role active twoStep email tags note",
  customer: "role active twoStep email tags note",
  task: "text dueAt personId done",
  message: "text dueAt personId done",
  checkout: "result",
};
const cases = Object.entries(SENT).flatMap(([kind, fields]) =>
  fields.split(" ").map((field) => [kind, field] as const),
);

afterEach(() => vi.unstubAllEnvs());

describe("the Kind filter", () => {
  it("offers every kind the backend sends, each with a name", () => {
    vi.stubEnv("ADMIN_MODULES", "all");
    const options = entityOptions(t);
    const kinds = [...AUDIT_ENTITIES, ...Object.keys(AUDIT_MODULE_ENTITIES)];
    expect(options.map(({ value }) => value)).toEqual(kinds);
    expect(kinds.sort()).toEqual(Object.keys(t.entities).sort());
    for (const kind of Object.keys(SENT)) expect(kinds).toContain(kind);
    expect(kinds).toEqual(expect.arrayContaining(["report", "role", "media"]));
    expect(kinds).not.toContain("refund");
  });

  it("leaves out the kinds of parts that are off", () => {
    vi.stubEnv("ADMIN_MODULES", "tasks");
    const values = entityOptions(t).map(({ value }) => value);
    expect(values).toEqual([...AUDIT_ENTITIES, "task"]);
  });
});

describe("field names", () => {
  it.each(cases)("%s: %s has a name", (kind, field) => {
    expect(fieldName(kind, field, t)).not.toBe(field);
  });

  it.each([
    ["return", "order", "Order"],
    ["category", "order", "Position"],
    ["flashSale", "title", "Name"],
    ["content", "title", "Title"],
    ["sizeGuide", "title", "Title"],
    ["page-seo", "title", "Search title"],
    ["product", "stock navy / XL", "Stock navy / XL"],
    ["role", "orders.view", "orders.view"],
    ["setting", "Inside Dhaka fee", "Inside Dhaka fee"],
  ])("%s: %s reads %s", (kind, field, name) => {
    expect(fieldName(kind, field, t)).toBe(name);
  });
});
