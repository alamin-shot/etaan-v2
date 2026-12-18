import Papa from "papaparse";

import { csvSafe } from "@/lib/admin/products/csv-safe";
import type { ProductExportRow } from "@/types/api/admin/products";

const taka = (poisha: number) => String(poisha / 100);

// Export rows → CSV text. Prices in whole Taka (D-202); lists joined with "|".
export function productsCsv(items: readonly ProductExportRow[]) {
  return Papa.unparse({
    fields: [
      "id",
      "slug",
      "name",
      "status",
      "category",
      "type",
      "fit",
      "season",
      "price_taka",
      "compare_at_taka",
      "colours",
      "sizes",
      "stock",
      "updated_at",
    ],
    data: items.map((row) =>
      [
        row.id,
        row.slug,
        row.name,
        row.status,
        row.category.id,
        row.type,
        row.fit,
        row.season,
        taka(row.price.amount),
        row.compareAtPrice ? taka(row.compareAtPrice.amount) : "",
        row.colours.join("|"),
        row.sizes.join("|"),
        row.stock,
        row.updatedAt,
      ].map(csvSafe),
    ),
  });
}
