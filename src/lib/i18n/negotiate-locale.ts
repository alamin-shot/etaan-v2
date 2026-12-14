import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";

import { DEFAULT_LOCALE, LOCALES } from "@/constants/locales";
import type { Locale } from "@/types/i18n/locale";
import { isLocale } from "@/lib/i18n/is-locale";

// Accept-Language → "en" | "bn" (Next i18n guide pattern); default en (D-071). Malformed headers fall back.
export function negotiateLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  try {
    const languages = new Negotiator({
      headers: { "accept-language": acceptLanguage },
    }).languages();
    const matched = match(languages, [...LOCALES], DEFAULT_LOCALE);
    return isLocale(matched) ? matched : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}
