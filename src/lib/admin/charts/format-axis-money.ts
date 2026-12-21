import { INTL_LOCALE } from "@/lib/date/format-date";

const formatter = new Intl.NumberFormat(INTL_LOCALE, {
  style: "currency",
  currency: "BDT",
  currencyDisplay: "narrowSymbol",
  notation: "compact",
  maximumFractionDigits: 1,
});

// Poisha → "৳120K": short money for chart axes only (exact amounts use formatMoney).
export const formatAxisMoney = (poisha: number) =>
  formatter.format(poisha / 100);
