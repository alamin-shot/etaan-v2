import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { Locale } from "@/types/i18n/locale";

// "{n} of {total}" → the function the Carousel needs, with the locale's digits (bn: ২টির মধ্যে ১).
export function slideLabel(template: string, locale: Locale) {
  return (n: number, total: number) =>
    fill(template, {
      n: formatNumber(n, locale),
      total: formatNumber(total, locale),
    });
}
