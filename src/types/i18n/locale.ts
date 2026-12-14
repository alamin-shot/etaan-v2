import type { LOCALES } from "@/constants/locales";

export type Locale = (typeof LOCALES)[number];

// A storefront path in one language (locale switcher output).
export type LocalePath =
  `/${Locale}` | `/${Locale}/${string}` | `/${Locale}?${string}`;
