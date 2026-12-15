import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";

// "{n} of {total}" → the function the Carousel needs.
export function slideLabel(template: string) {
  return (n: number, total: number) =>
    fill(template, { n: formatNumber(n), total: formatNumber(total) });
}
