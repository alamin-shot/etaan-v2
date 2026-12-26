// Staff accounts (BACKEND-ADMIN §4).
export const STAFF_STATUSES = ["invited", "active", "inactive"] as const;

export const STAFF_STATUS_BADGE = {
  invited: "pill-warning",
  active: "pill-success",
  inactive: "pill-neutral",
} as const;

export const STAFF_LIMITS = {
  name: 120,
  passwordMin: 12,
  passwordMax: 128,
} as const;
