import Papa from "papaparse";

import { IMPORT_LIMITS, IMPORT_NEEDED } from "@/constants/admin/product-tools";
import { importLine } from "@/lib/admin/products/import/import-line";
import { fill } from "@/lib/text/fill";
import type { ImportFile } from "@/types/admin/product-import";
import type { ProductOptions } from "@/types/api/admin/products";
import type { ImportText } from "@/types/components/pages/admin-product-tools";

// Reads and checks the file in the browser; nothing is sent. Loaded with the first file.
export async function readImport(
  file: File,
  options: ProductOptions,
  t: ImportText["errors"],
): Promise<ImportFile> {
  const refuse = (error: string) => ({ name: file.name, error, lines: [] });
  if (file.size > IMPORT_LIMITS.fileBytes) return refuse(t.tooBig);
  const { data, meta } = Papa.parse<Record<string, string>>(await file.text(), {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: (name) => name.trim().toLowerCase(),
  });
  const missing = IMPORT_NEEDED.filter((name) => !meta.fields?.includes(name));
  // A file that is no table at all has none of them.
  if (missing.length === IMPORT_NEEDED.length) return refuse(t.unreadable);
  if (missing.length) {
    return refuse(fill(t.columns, { columns: missing.join(", ") }));
  }
  if (!data.length) return refuse(t.empty);
  if (data.length > IMPORT_LIMITS.rows) {
    return refuse(fill(t.tooMany, { rows: IMPORT_LIMITS.rows }));
  }
  return {
    name: file.name,
    error: null,
    // Line 1 holds the column names.
    lines: data.map((cells, index) => importLine(cells, index + 2, options)),
  };
}
