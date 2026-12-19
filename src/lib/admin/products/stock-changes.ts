import type { StockUpdate } from "@/types/api/admin/products";
import type {
  StockFormLine,
  StockLoaded,
} from "@/types/hooks/admin-product-stock";

// The grid's edited cells → the checked set the stock endpoint takes (L2, D-267): only SKUs that
// were saved, are still chosen, and changed; `from` is what the editor loaded.
export function stockChanges(
  current: StockFormLine[],
  loaded: StockLoaded,
  colours: string[],
  sizes: string[],
): StockUpdate["changes"] {
  return current.flatMap((line, index) => {
    const before = loaded?.[index];
    if (before?.qty === undefined || before.qty === line.qty) return [];
    if (!colours.includes(line.colour) || !sizes.includes(line.size)) return [];
    return [
      {
        colour: line.colour,
        size: line.size,
        from: Number(before.qty),
        to: Number(line.qty),
      },
    ];
  });
}
