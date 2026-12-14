import { warnIfPaisa } from "@/lib/money/warn-if-paisa";
import type { Locale } from "@/types/i18n/locale";

const POISHA_PER_TAKA = 100;

const INTL_LOCALE: Record<Locale, string> = { en: "en-BD", bn: "bn-BD" };

const formatters = new Map<Locale, Intl.NumberFormat>();

function formatterFor(locale: Locale) {
  let formatter = formatters.get(locale);
  if (!formatter) {
    formatter = new Intl.NumberFormat(INTL_LOCALE[locale], {
      style: "currency",
      currency: "BDT",
      currencyDisplay: "narrowSymbol",
      maximumFractionDigits: 0,
    });
    formatters.set(locale, formatter);
  }
  return formatter;
}

// Amounts are integers in poisha (D-029), already whole Taka from the server (D-202); shown as
// en "৳1,250", bn "১,২৫০৳" (D-197). This never rounds on purpose.
export function formatMoney(poisha: number, locale: Locale) {
  warnIfPaisa(poisha);
  return formatterFor(locale).format(poisha / POISHA_PER_TAKA);
}
