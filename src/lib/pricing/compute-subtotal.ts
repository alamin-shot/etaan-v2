import { roundDownToTaka } from "@/lib/pricing/round-down-to-taka";
import type { PricedLine } from "@/types/pricing/pricing";

// One line: price × quantity in poisha, down to whole Taka (D-204).
export const lineTotal = ({ price, qty }: PricedLine) =>
  roundDownToTaka(price * qty);

export const computeSubtotal = (lines: readonly PricedLine[]) =>
  lines.reduce((sum, line) => sum + lineTotal(line), 0);
