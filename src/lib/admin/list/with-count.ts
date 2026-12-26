import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";

// "Placed (3)"; the bare label while the count isn't known.
export const withCount = (
  label: string,
  count: number | undefined,
  text: string,
) =>
  count === undefined
    ? label
    : fill(text, { label, count: formatNumber(count) });
