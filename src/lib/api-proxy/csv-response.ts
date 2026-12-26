import "server-only";

// A CSV file the browser saves. The leading mark tells Excel it is UTF-8 (Bangla names).
export const csvResponse = (csv: string, name: string, requestId: string) =>
  new Response(`\uFEFF${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${name}.csv"`,
      "Cache-Control": "no-store",
      "X-Request-Id": requestId,
    },
  });
