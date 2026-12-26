import "server-only";

import { csvTable } from "@/lib/admin/csv-table";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { staffListPages } from "@/lib/api-handlers/admin/staff-list-pages";
import { csvResponse } from "@/lib/api-proxy/csv-response";
import { jsonError } from "@/lib/api-proxy/json-response";
import { todayInDhaka } from "@/lib/date/iso-date";
import type { ListExport, ListFile } from "@/types/admin/list-export";

// One list as a file: its filters, all its rows, one line per row.
export const listFile =
  <Row, K extends string>(
    name: string,
    { path, query, schema, columns, cells }: ListExport<Row, K>,
  ): ListFile =>
  async ({ params, headers, requestId }) => {
    const filters = parseListParams(query, params);
    const result = await staffListPages({
      path,
      query: Object.fromEntries(
        Object.entries(filters).map(([key, value]) => [
          key,
          value === undefined ? undefined : String(value),
        ]),
      ),
      schema,
      headers,
    });
    if (!result.ok) return jsonError(result.error, requestId);
    const csv = csvTable(columns, result.data.map(cells));
    return csvResponse(csv, `${name}-${todayInDhaka()}`, requestId);
  };
