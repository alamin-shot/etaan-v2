import { ok, refuse } from "./answer.mjs";
import { stockRows } from "./stock-adjust.mjs";

const REPORTS = {
  "sales-by-day": [
    ["2026-12-22", "2026-12-22", { orders: 4, items: 6, sales: 540000 }],
    ["2026-12-21", "2026-12-21", { orders: 2, items: 2, sales: 270000 }],
  ].map(([key, label, n]) => [key, label, { ...n, discount: 0, refunds: 0 }]),
  "sales-by-product": [
    ["linen-shirt", "=Linen shirt", { items: 5, sales: 750000 }],
  ],
  "profit-by-product": [
    [
      "linen-shirt",
      "Linen shirt",
      {
        items: 5,
        sales: 750000,
        refunds: 150000,
        cost: 450000,
        returnedCost: 90000,
        profit: 240000,
      },
    ],
  ],
  "profit-by-day": [
    [
      "2026-12-22",
      "2026-12-22",
      {
        orders: 4,
        sales: 540000,
        refunds: 100000,
        cost: 360000,
        returnedCost: 60000,
        fees: 24000,
        expenses: 200000,
        profit: -84000,
      },
    ],
  ],
  couriers: [
    [
      "pathao",
      "pathao",
      {
        parcels: 10,
        delivered: 9,
        failed: 1,
        due: 1200000,
        collected: 1100000,
        settled: 900000,
      },
    ],
  ],
};

const sum = (rows) =>
  rows.reduce((totals, row) => {
    for (const [name, value] of Object.entries(row))
      if (typeof value === "number") totals[name] = (totals[name] ?? 0) + value;
    return totals;
  }, {});

// Reports (BACKEND-ADMIN §12). Kinds without rows here are empty.
export const REPORT_CALLS = {
  "GET /reports/:kind": ({ params, query: { from, to, productId } }) => {
    if (!from || !to) return refuse(422, "VALIDATION_FAILED");
    if (params.kind === "stock") {
      const rows = stockRows({ productId });
      return ok({ from, to, rows, totals: { ...sum(rows), unknownCost: 1 } });
    }
    const rows = (REPORTS[params.kind] ?? []).map(([key, label, numbers]) => ({
      key,
      label,
      ...numbers,
    }));
    return ok({ from, to, rows, totals: sum(rows) });
  },
};
