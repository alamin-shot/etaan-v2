// Lists whose headings sort, with the columns the backend can sort by (plan 26 A). The names are the
// `sort` values of BACKEND-ADMIN §22, "-" in front for descending.
export const LIST_SORTS = {
  suppliers: ["name", "purchases", "spent", "last"],
  couriers: [],
  discounts: ["code", "used", "given", "ends"],
  "flash-sales": ["title", "starts", "ends"],
  purchases: ["number", "date", "pieces", "total"],
  collections: ["name", "products", "updated"],
  expenses: ["date", "category", "amount"],
  customers: ["orders", "spent", "lastOrder"],
  returns: ["created"],
  payments: ["at", "amount"],
  payouts: ["paidAt", "expected", "received"],
  invoices: ["number", "issuedAt", "total"],
  parcels: ["days", "toCollect"],
  stock: ["name"],
  history: ["at"],
} as const;

export const LIST_SIZES = [25, 50, 100] as const;
export const DEFAULT_LIST_SIZE = 50;

// Lists with a CSV file made by our server from the list's own answers, and who may have it.
export const LIST_EXPORTS = {
  suppliers: "purchases.export",
  purchases: "purchases.export",
  expenses: "expenses.export",
  discounts: "promotions.export",
  returns: "returns.export",
} as const;
export const LIST_EXPORT_PAGES = 50;
