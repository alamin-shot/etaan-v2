import { expect, it } from "vitest";

import { csvTable } from "@/lib/admin/csv-table";
import { bulkResult } from "@/lib/admin/orders/bulk-result";
import { viewSearch } from "@/lib/admin/orders/view-search";
import t from "@/messages/en/admin-order-desk.json";

// Plan 25 J: several orders at once, saved views and the CSV file.
it("bulk result names what didn't follow", () => {
  const failed = [{ id: "o2", number: "ET-2", code: "INVALID_TRANSITION" }];
  expect(bulkResult({ done: ["o1"], failed: [] }, t).kind).toBe("done");
  expect(bulkResult({ done: ["o1"], failed }, t).text).toBe(
    "Orders changed: 1. Not changed: ET-2 (This step is not possible now).",
  );
});

it("a saved view never keeps the search text", () => {
  const params = new URLSearchParams(
    "status=placed&q=0171&page=3&amount=over-5000",
  );
  expect(viewSearch(params)).toBe("amount=over-5000&status=placed");
});

it("CSV: money in Taka, no formulas", () => {
  const total = { amount: 277000, currency: "BDT" as const };
  expect(csvTable(["name", "total"], [{ name: "=1+1", total }])).toBe(
    "name,total_taka\r\n'=1+1,2770",
  );
});
