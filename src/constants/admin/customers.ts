// Customers (BACKEND-ADMIN §5).
export const CUSTOMER_FILTERS = ["refused", "blocked"] as const;
export const CUSTOMER_SORTS = ["-lastOrder", "-orders", "-spent"] as const;
export const DEFAULT_CUSTOMER_SORT = "-lastOrder";
// From this many refused parcels an order carries a warning (D-310 Q8).
export const REFUSED_WARNING = 2;
// Worked out by the backend: new = first order, risky = refused parcels or blocked.
export const CUSTOMER_GROUPS = ["new", "regular", "best", "risky"] as const;
export const CUSTOMER_LIMITS = {
  note: 500,
  reason: 200,
  name: 50,
  tags: 10,
  tag: 20,
} as const;
export const CUSTOMER_EXPORT_COLUMNS = [
  "name",
  "phone",
  "email",
  "group",
  "tags",
  "orders",
  "spent",
  "refused",
  "lastOrderAt",
] as const;
