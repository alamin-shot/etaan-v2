// Reports (BACKEND-ADMIN §12): which columns each kind has, and how a number is shown.
export const REPORT_KINDS = [
  "sales-by-day",
  "sales-by-category",
  "sales-by-product",
  "sales-by-variant",
  "sales-by-district",
  "couriers",
  "profit-by-day",
  "profit-by-product",
  "stock",
] as const;

// Need the purchasing part and products.cost (plan 25 M).
export const PROFIT_REPORTS = ["profit-by-day", "profit-by-product"] as const;

export const REPORT_COLUMNS = {
  "sales-by-day": ["orders", "items", "sales", "discount", "refunds"],
  "sales-by-category": ["items", "sales"],
  "sales-by-product": ["items", "sales"],
  "sales-by-variant": ["colour", "size", "items", "sales"],
  "sales-by-district": ["orders", "sales", "failed", "returned"],
  couriers: ["parcels", "delivered", "failed", "due", "collected", "settled"],
  "profit-by-day": [
    "orders",
    "sales",
    "refunds",
    "cost",
    "returnedCost",
    "fees",
    "expenses",
    "profit",
  ],
  "profit-by-product": [
    "items",
    "sales",
    "refunds",
    "cost",
    "returnedCost",
    "profit",
  ],
  // Colour and size only for one product, the value only for staff who may see costs (plan 27).
  stock: ["colour", "size", "inStock", "value", "sold", "daysLeft"],
} as const;

export const REPORT_TEXT_COLUMNS = ["colour", "size"] as const;

export const REPORT_MONEY_COLUMNS = [
  "sales",
  "value",
  "discount",
  "refunds",
  "due",
  "collected",
  "settled",
  "cost",
  "returnedCost",
  "fees",
  "expenses",
  "profit",
] as const;

// "3 (12%)": a part of all orders or parcels in the row.
export const REPORT_RATE_COLUMNS = ["failed", "returned"] as const;

export const REPORT_DAYS = { default: 30, max: 366 } as const;
