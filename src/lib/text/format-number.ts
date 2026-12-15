import { INTL_LOCALE } from "@/lib/date/format-date";

const NEEDS_GROUPING = 1_000;

// One shared formatter: creating one is slow, and every carousel slide needs a number (D-222).
let formatter: Intl.NumberFormat | null = null;

// Whole or decimal numbers with grouping ("1,250"); small whole numbers skip Intl entirely.
export function formatNumber(value: number) {
  if (Number.isInteger(value) && value >= 0 && value < NEEDS_GROUPING)
    return String(value);
  formatter ??= new Intl.NumberFormat(INTL_LOCALE);
  return formatter.format(value);
}
