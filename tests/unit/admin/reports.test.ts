import { describe, expect, it } from "vitest";

import { reportCell } from "@/lib/admin/reports/report-cell";
import { reportCsv } from "@/lib/admin/reports/report-csv";
import { reportPeriod } from "@/lib/admin/reports/report-period";
import { rowName } from "@/lib/admin/reports/row-name";
import t from "@/messages/en/admin-reports.json";

const kind = "sales-by-day" as const;
const TODAY = "2026-12-24";

describe("report days", () => {
  it("the last 30 days unless chosen", () => {
    expect(reportPeriod({ kind }, TODAY)).toEqual({
      kind,
      from: "2026-11-25",
      to: TODAY,
    });
  });

  it("never the future, never backwards, at most 366 days", () => {
    const at = (from: string, to: string) => {
      const period = reportPeriod({ kind, from, to }, TODAY);
      return [period.from, period.to];
    };
    expect(at("2026-12-20", "2027-01-05")).toEqual(["2026-12-20", TODAY]);
    expect(at("2026-12-10", "2026-12-01")).toEqual([
      "2026-12-01",
      "2026-12-10",
    ]);
    expect(at("2020-01-01", "2026-12-24")).toEqual(["2025-12-24", TODAY]);
    expect(at("2027-01-01", "2027-02-01")).toEqual([TODAY, TODAY]);
  });
});

describe("report numbers", () => {
  it("money, parts of all orders, and nothing", () => {
    const row = { orders: 8, sales: 125000, failed: 1, colour: null };
    expect(reportCell(row, "sales", t)).toBe("৳1,250");
    expect(reportCell(row, "failed", t)).toBe("1 (13%)");
    expect(reportCell({ orders: 0, failed: 0 }, "failed", t)).toBe("0");
    expect(reportCell(row, "colour", t)).toBe("–");
  });

  it("names days and couriers", () => {
    const row = { key: "2026-12-22", label: "2026-12-22" };
    expect(rowName(row, kind, t)).toBe("Dec 22, 2026");
    expect(rowName(row, "profit-by-day", t)).toBe("Dec 22, 2026");
    expect(rowName({ key: "redx", label: "redx" }, "couriers", t)).toBe("RedX");
    expect(rowName({ key: "other", label: "other" }, "couriers", t)).toBe(
      "Other courier",
    );
  });

  it("the file has plain Taka and no cell that runs as a formula", () => {
    const rows = [{ key: "a", label: "=1+1", items: 2, sales: 150000 }];
    expect(
      reportCsv({ rows, totals: {} }, { kind: "sales-by-product" }).split(
        "\r\n",
      ),
    ).toEqual(["key,name,items,sales_taka", "a,'=1+1,2,1500"]);
  });
});
