import { isLocale } from "@/lib/i18n/is-locale";
import type { LocalizedText } from "@/types/mocks/handler";
import type { QueryValue } from "@/types/data-source/request";
import type { Locale } from "@/types/i18n/locale";

// `?locale=en|bn` picks one language, as the real backend does; anything else is rejected by the handler.
export function pickLocale(value: QueryValue) {
  return typeof value === "string" && isLocale(value) ? value : null;
}

export function text(value: LocalizedText, locale: Locale) {
  return value[locale];
}
