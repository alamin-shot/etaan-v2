import { describe, expect, it } from "vitest";

import { toMenuForm, toMenuWrite } from "@/lib/admin/content/menu-form";
import { isFreeSlug } from "@/lib/content/is-free-slug";
import { toSlug } from "@/lib/text/to-slug";
import menu from "@/messages/en/admin-shop-menu.json";
import { createMenuFormSchema } from "@/validations/admin/shop-menu-form-schema";

const link = { label: "Shirts", href: "/c/men/shirts", hidden: true } as const;

describe("the shop without a developer (plan 26 C)", () => {
  it("menu: form and back, hidden stays hidden", () => {
    const form = toMenuForm({
      id: "men",
      label: "Men",
      version: 2,
      hasPrevious: true,
      top: [],
      columns: [{ title: "Tops", hidden: false, links: [link] }],
      sale: [link],
    });
    expect(form.columns[0]).toMatchObject({ shown: true });
    expect(toMenuWrite(form, 2)).toEqual({
      version: 2,
      label: "Men",
      top: [],
      columns: [{ title: "Tops", hidden: false, links: [link] }],
      sale: [link],
    });
  });

  it("menu links stay inside the shop", () => {
    const schema = createMenuFormSchema(menu.errors);
    const check = (href: string) =>
      schema.safeParse({
        label: "Men",
        top: [{ label: "x", href, shown: true }],
        columns: [],
        sale: [],
      }).success;
    expect(check("/c/men")).toBe(true);
    for (const bad of ["", "c/men", "//evil.test", "https://x.test", "/a b"])
      expect(check(bad), bad).toBe(false);
  });

  it("a new page gets a free address from its title", () => {
    expect(toSlug("  Eid Offer 2027! ")).toBe("eid-offer-2027");
    expect(toSlug("ঈদ")).toBe("");
    expect(isFreeSlug("eid-offer")).toBe(true);
    for (const taken of ["cart", "c", "faq", "admin", "media"])
      expect(isFreeSlug(taken), taken).toBe(false);
  });
});
