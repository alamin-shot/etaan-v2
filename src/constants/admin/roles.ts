// The 7 fixed staff roles (D-149, D-158); Owner = super admin with every permission (D-231).
export const STAFF_ROLES = [
  "owner",
  "admin",
  "catalogManager",
  "orderManager",
  "support",
  "contentEditor",
  "viewer",
] as const;
