import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type {
  ProductChange,
  ProductChangesText,
} from "@/types/admin/product-changes";
import type { ProductChangeValues } from "@/types/forms/admin-product-changes";

export const EMPTY_CHANGE: ProductChangeValues = {
  kind: "",
  direction: "up",
  unit: "percent",
  percent: "",
  amount: null,
  season: "",
  limit: "",
  collectionId: "",
  reason: "",
};

// Checked form values → the change; null while nothing is chosen.
export function toProductChange(v: ProductChangeValues): ProductChange | null {
  const sign = v.direction === "up" ? 1 : -1;
  const percent = Number(v.percent);
  switch (v.kind) {
    case "price":
      return {
        kind: "price",
        step:
          v.unit === "percent"
            ? { by: "percent", value: sign * percent }
            : { by: "amount", value: sign * (v.amount ?? 0) },
      };
    case "sale":
      return { kind: "sale", percent };
    case "endSale":
      return { kind: "endSale" };
    case "season":
      return { kind: "season", season: v.season };
    case "lowStock":
      return { kind: "lowStock", value: Number(v.limit) };
    case "collection":
      return { kind: "collection", collectionId: v.collectionId };
    default:
      return null;
  }
}

// "Prices up 10%", "Season: Winter".
export function changeWords(
  change: ProductChange,
  target: string | null,
  t: ProductChangesText["words"],
) {
  if (change.kind === "price") {
    const { by, value } = change.step;
    const size = Math.abs(value);
    const words = by === "percent" ? `${size}%` : formatMoney(size);
    return fill(value > 0 ? t.up : t.down, { value: words });
  }
  if (change.kind === "sale")
    return fill(t.sale, { value: `${change.percent}%` });
  if (change.kind === "endSale") return t.endSale;
  const value =
    change.kind === "lowStock" ? String(change.value) : (target ?? "–");
  return fill(t[change.kind], { value });
}
