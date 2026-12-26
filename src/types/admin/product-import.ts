import type { ProductImportRow } from "@/types/api/admin/product-tools";
import type { ImportText } from "@/types/components/pages/admin-product-tools";

export type ImportProblem = keyof ImportText["problems"];

/** One line of the file, with everything that is wrong with it. */
export type ImportLine = {
  line: number;
  name: string;
  product: ProductImportRow | null;
  problems: ImportProblem[];
};

export type ImportFile = {
  name: string;
  /** Why the whole file can't be used. */
  error: string | null;
  lines: ImportLine[];
};
