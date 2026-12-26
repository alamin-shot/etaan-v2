import type { Money } from "@/types/api/catalog";

/** What a cell of a CSV file can be made from. */
export type CsvCell = string | number | boolean | Money | null | undefined;
