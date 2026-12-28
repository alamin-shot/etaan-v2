import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { AddProblemLabels } from "@/types/components/features/cart";

// Why an item was not added, in words; "" when nothing is wrong (product page and quick add).
export function addProblem(
  code: string | null,
  limit: number | null,
  labels: AddProblemLabels,
) {
  if (!code) return "";
  if (code === "OUT_OF_STOCK") return labels.soldOut;
  if (code === "CART_FULL") return labels.bagFull;
  if (code === "QTY_LIMIT" && limit !== null)
    return fill(labels.qtyLimit, { max: formatNumber(limit) });
  return labels.failed;
}
