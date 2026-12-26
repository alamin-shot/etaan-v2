import Papa from "papaparse";

import { csvSafe } from "@/lib/admin/csv-safe";
import type { CsvCell } from "@/types/admin/csv";

const isMoney = (cell: CsvCell) => typeof cell === "object" && cell !== null;

const plain = (cell: CsvCell) => {
  if (cell === null || cell === undefined) return "";
  return typeof cell === "object" ? String(cell.amount / 100) : String(cell);
};

// Rows → CSV text, one column per field. Money in whole Taka under "…_taka", so a spreadsheet can
// add it up; a cell can never run as a formula.
export function csvTable<K extends string>(
  columns: readonly K[],
  rows: readonly Readonly<Record<K, CsvCell>>[],
) {
  const money = new Set(
    columns.filter((c) => rows.some((row) => isMoney(row[c]))),
  );
  return Papa.unparse({
    fields: columns.map((c) => (money.has(c) ? `${c}_taka` : c)),
    data: rows.map((row) => columns.map((c) => csvSafe(plain(row[c])))),
  });
}
