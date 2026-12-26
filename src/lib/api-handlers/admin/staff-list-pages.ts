import "server-only";

import { LIST_EXPORT_PAGES } from "@/constants/admin/list-tools";
import { callDataSource } from "@/lib/data-source/call-data-source";
import type { ListPagesCall } from "@/types/admin/list-export";
import type { Result } from "@/types/api/result";

const PAGE_SIZE = 100;

// Every row the filters show, page by page and never more than 5,000. `export` tells the backend to
// check the export permission and, for page 1, to write one line in the activity log.
export async function staffListPages<Row>({
  path,
  query,
  schema,
  headers,
}: ListPagesCall<Row>): Promise<Result<Row[]>> {
  const rows: Row[] = [];
  for (let page = 1; page <= LIST_EXPORT_PAGES; page += 1) {
    const asked = { ...query, page, pageSize: PAGE_SIZE, export: true };
    const result = await callDataSource(
      { method: "GET", path, query: asked, headers },
      schema,
    );
    if (!result.ok) return result;
    rows.push(...result.data.items);
    if (page * PAGE_SIZE >= result.data.total) break;
  }
  return { ok: true, data: rows, meta: undefined };
}
