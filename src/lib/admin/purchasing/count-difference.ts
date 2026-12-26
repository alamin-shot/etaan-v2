import type { SkuLine } from "@/types/forms/admin-purchasing";

// Counted minus the number in the system; null while nothing useful is typed.
export const countDifference = ({
  qty,
  stock,
}: Pick<SkuLine, "qty" | "stock">) =>
  /^\d{1,6}$/.test(qty) ? Number(qty) - stock : null;

export function countSummary(lines: readonly Pick<SkuLine, "qty" | "stock">[]) {
  const counted = lines
    .map(countDifference)
    .filter((difference) => difference !== null);
  return {
    count: counted.length,
    different: counted.filter((difference) => difference !== 0).length,
  };
}
