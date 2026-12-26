// What can be added without leaving a form (plan 26 D).
export const QUICK_ADD_KINDS = [
  "supplier",
  "courier",
  "category",
  "colour",
  "collection",
] as const;
export const QUICK_ADD_LIMITS = { name: 40, phone: 20 } as const;
