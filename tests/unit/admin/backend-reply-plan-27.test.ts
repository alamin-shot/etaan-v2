import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

import { categoryNames } from "@/lib/admin/content/category-names";
import { productCategoryNames } from "@/lib/admin/content/product-category-names";
import { mediaUseHref } from "@/lib/admin/media/media-use-href";
import { staffCatalogWrite } from "@/lib/api-handlers/admin/staff-catalog-write";
import { staffMediaWrite } from "@/lib/api-handlers/admin/staff-media";
import t from "@/messages/en/admin-discounts.json";
import { createFlashSaleFormSchema } from "@/validations/admin/flash-sale-form-schema";
import { flashSaleWriteSchema } from "@/validations/api/admin/flash-sale-schemas";

vi.mock("@/lib/data-source/call-data-source", () => ({
  callDataSource: vi.fn(),
}));
vi.mock("@/lib/api-handlers/admin/staff-catalog-write", () => ({
  staffCatalogWrite: vi.fn(),
}));

const category = (
  id: string,
  name: string,
  kind: "audience" | "group" | "category" | "collection",
) => ({
  id,
  slug: id.split("/").at(-1) ?? id,
  path: id.split("/"),
  name,
  kind,
  href: `/c/${id}` as const,
});

// The backend's answers of 28 December (D-339).
describe("pieces per customer in a flash sale", () => {
  const accepts = (limit: number) => {
    const form = createFlashSaleFormSchema(t.errors).shape.perCustomerLimit;
    const api = flashSaleWriteSchema.safeParse({ perCustomerLimit: limit });
    const paths = api.error?.issues.map(({ path }) => path[0]) ?? [];
    return [
      form.safeParse(String(limit)).success,
      !paths.includes("perCustomerLimit"),
    ];
  };

  it("is 10 at most, in the form, the API check and the text", () => {
    expect(accepts(10)).toEqual([true, true]);
    expect(accepts(11)).toEqual([false, false]);
    expect(t.errors.perCustomer).toBe("Enter a number from 1 to 10.");
  });
});

describe("categories for coupons, flash sales and the stock report", () => {
  const tree = [
    {
      ...category("men", "Men", "audience"),
      children: [
        { ...category("men/new", "New in", "collection"), children: [] },
        {
          ...category("men/topwear", "Topwear", "group"),
          children: [category("men/shirts", "Shirts", "category")],
        },
      ],
    },
    { ...category("sale", "Sale", "collection"), children: [] },
  ];
  const ids = (options: { value: string }[]) => options.map((o) => o.value);

  it("leaves out collections there, and only there", () => {
    const own = ["men", "men/topwear", "men/shirts"];
    expect(ids(productCategoryNames(tree))).toEqual(own);
    expect(ids(categoryNames(tree))).toContain("sale");
    expect(ids(categoryNames(tree))).toContain("men/new");
  });
});

describe("where a photo is used", () => {
  it.each([
    ["content", "home", "/admin/content/home"],
    ["content", "dsc_1", "/admin/discounts/dsc_1"],
    ["content", "fls_1", "/admin/discounts/flash-sales/fls_1"],
    ["content", "store", "/admin/settings"],
    ["category", "men/shirts", "/admin/categories/men/shirts"],
  ] as const)("%s %s opens %s", (type, id, href) => {
    expect(mediaUseHref({ type, id, label: "" })).toBe(href);
  });
});

describe("picture uploads", () => {
  it("are open to staff who make or change promotions", async () => {
    const request = new NextRequest("http://localhost/admin");
    await staffMediaWrite(request, "req_1");
    const codes = vi.mocked(staffCatalogWrite).mock.calls[0]?.[2];
    expect(codes).toEqual(
      expect.arrayContaining(["promotions.create", "promotions.edit"]),
    );
  });
});
