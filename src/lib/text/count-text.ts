import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";

// "1 item" / "3 items": picks the one or many text and fills in {count} (English only, D-238).
export const countText = (count: number, one: string, many: string) =>
  fill(count === 1 ? one : many, { count: formatNumber(count) });
