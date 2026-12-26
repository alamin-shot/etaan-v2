import type { z } from "zod";

import type { CsvCell } from "@/types/admin/csv";
import type { DataSourceRequest } from "@/types/data-source/request";

type ListAnswer<Row> = { items: Row[]; total: number };

export type ListPagesCall<Row> = {
  path: DataSourceRequest["path"];
  query: DataSourceRequest["query"];
  schema: z.ZodType<ListAnswer<Row>>;
  headers: DataSourceRequest["headers"];
};

/** How a list becomes a CSV file. */
export type ListExport<Row, K extends string> = {
  path: DataSourceRequest["path"];
  query: z.ZodObject;
  schema: z.ZodType<ListAnswer<Row>>;
  columns: readonly K[];
  cells: (row: Row) => Record<K, CsvCell>;
};

export type ListFile = (call: {
  params: Record<string, string>;
  headers: Record<string, string>;
  requestId: string;
}) => Promise<Response>;
