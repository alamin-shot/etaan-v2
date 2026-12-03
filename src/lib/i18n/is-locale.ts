import { LOCALES } from "@/constants/locales";

import type { Locale } from "@/app/_types/i18n/locale";

export function isLocale(value: string): value is Locale {
  return LOCALES.some((locale) => locale === value);
}
