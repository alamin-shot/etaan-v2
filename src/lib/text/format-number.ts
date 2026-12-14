import { intlLocale } from "@/lib/date/format-date";
import { localDigits } from "@/lib/text/local-digits";
import type { Locale } from "@/types/i18n/locale";

const NEEDS_GROUPING = 1_000;

// One formatter per language: creating one is slow, and every carousel slide needs a number (D-222).
const formatters = new Map<Locale, Intl.NumberFormat>();

// Whole or decimal numbers in the locale's digits (bn: ১২৩).
export function formatNumber(value: number, locale: Locale) {
  if (Number.isInteger(value) && value >= 0 && value < NEEDS_GROUPING)
    return localDigits(String(value), locale);
  let formatter = formatters.get(locale);
  if (!formatter) {
    formatter = new Intl.NumberFormat(intlLocale(locale));
    formatters.set(locale, formatter);
  }
  return formatter.format(value);
}
