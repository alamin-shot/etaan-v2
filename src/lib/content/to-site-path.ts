import type { NavPath } from "@/types/api/content";

// A checked address of this site, with its type ("faq" → "/faq").
export const toSitePath = (href: string): NavPath =>
  `/${href.replace(/^\/+/, "")}`;
