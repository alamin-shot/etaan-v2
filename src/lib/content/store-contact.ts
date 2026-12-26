import { SOCIAL_LINKS } from "@/constants/admin/settings";
import { telHref } from "@/lib/phone/phone-links";
import type { StoreDetails } from "@/types/api/admin/settings";
import type { StoreContactLines } from "@/types/content/store-contact";

// What the footer and the contact page show of the shop's details: only what staff filled in.
export function storeContact(store: StoreDetails): StoreContactLines {
  const { phone, email, address, openingHours, social } = store;
  const lines = [
    { id: "phone", text: phone, href: telHref(phone.replace(/[^+\d]/g, "")) },
    { id: "email", text: email, href: `mailto:${email}` },
    { id: "address", text: address },
    { id: "openingHours", text: openingHours },
  ].filter(({ text }) => text);
  const socials = SOCIAL_LINKS.flatMap((id) =>
    social[id] ? [{ id, href: social[id] }] : [],
  );
  return { lines, socials, empty: !lines.length && !socials.length };
}
