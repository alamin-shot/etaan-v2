import { cacheLife } from "next/cache";

import { intlLocale } from "@/lib/date/format-date";
import { todayInDhaka } from "@/lib/date/iso-date";
import type { Locale } from "@/types/i18n/locale";

// This year in Bangladesh, in the locale's digits and without grouping ("2026" / "২০২৬"). Cached so
// static pages can show it (a plain `new Date()` is not allowed while prerendering with Cache Components).
export async function getCurrentYearCached(locale: Locale) {
  "use cache";
  cacheLife("days");
  const year = Number(todayInDhaka().slice(0, 4));
  return new Intl.NumberFormat(intlLocale(locale), {
    useGrouping: false,
  }).format(year);
}
