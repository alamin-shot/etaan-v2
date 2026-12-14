import { localDigits } from "@/lib/text/local-digits";
import type { Locale } from "@/types/i18n/locale";

// 8 → "08" (bn: "০৮"), for clocks (whole numbers).
export function formatTwoDigits(value: number, locale: Locale) {
  return localDigits(String(value).padStart(2, "0"), locale);
}
