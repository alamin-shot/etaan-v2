import { INTL_LOCALE } from "@/lib/date/format-date";
import { warnIfPaisa } from "@/lib/money/warn-if-paisa";

const POISHA_PER_TAKA = 100;

let formatter: Intl.NumberFormat | null = null;

// Amounts are integers in poisha (D-029), already whole Taka from the server (D-202); shown as
// "৳1,250" (D-197, English only since D-238). This never rounds on purpose.
export function formatMoney(poisha: number) {
  warnIfPaisa(poisha);
  formatter ??= new Intl.NumberFormat(INTL_LOCALE, {
    style: "currency",
    currency: "BDT",
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  });
  return formatter.format(poisha / POISHA_PER_TAKA);
}
