import { describe, expect, it } from "vitest";

import { EMPTY_STORE } from "@/constants/content/empty-store";
import { storeContact } from "@/lib/content/store-contact";

describe("shop contact details", () => {
  it("shows nothing until staff saved something", () => {
    expect(storeContact(EMPTY_STORE).empty).toBe(true);
  });

  it("keeps only filled lines, with working links", () => {
    const { lines, socials, empty } = storeContact({
      ...EMPTY_STORE,
      phone: "+880 9600-000000",
      email: "help@shop.test",
      social: { ...EMPTY_STORE.social, instagram: "https://instagram.com/x" },
    });
    expect(empty).toBe(false);
    expect(lines).toEqual([
      { id: "phone", text: "+880 9600-000000", href: "tel:+8809600000000" },
      { id: "email", text: "help@shop.test", href: "mailto:help@shop.test" },
    ]);
    expect(socials).toEqual([
      { id: "instagram", href: "https://instagram.com/x" },
    ]);
  });
});
