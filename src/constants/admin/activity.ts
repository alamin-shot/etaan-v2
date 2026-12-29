// What the history can be filtered by (plan 24 C): the backend's `entity.type` values.
export const AUDIT_ENTITIES = [
  "order",
  "product",
  "category",
  "page-seo",
  "staff",
] as const;

// Kinds of the parts that wait for the backend: shown while their part is on.
export const AUDIT_MODULE_ENTITIES = {
  setting: "settings",
  customer: "customers",
  return: "returns",
  discount: "discounts",
  flashSale: "discounts",
  content: "content",
  sizeGuide: "content",
  // Plan 25.
  payment: "billing",
  payout: "billing",
  courier: "delivery",
  supplier: "purchasing",
  purchase: "purchasing",
  collection: "productTools",
  expense: "expenses",
  media: "media",
  // Plan 26.
  role: "roles",
  task: "tasks",
  message: "messages",
  // A call about an unfinished checkout, and a downloaded report (D-342).
  checkout: "delivery",
  report: "reports",
} as const;

export const ACTIVITY_PAGE_SIZE = 50;
