import { staffLogin } from "@/mocks/admin/auth/login";
import {
  getDemoStaffAccounts,
  listAudit,
  updateStaffPreferences,
} from "@/mocks/admin/auth/other-handlers";
import {
  staffLogout,
  staffMe,
  staffRefresh,
} from "@/mocks/admin/auth/session-handlers";
import { staffVerify } from "@/mocks/admin/auth/verify";
import { getOverview } from "@/mocks/admin/overview/handler";
import { bulkAdminProducts } from "@/mocks/admin/products/bulk";
import {
  exportAdminProducts,
  listAdminProducts,
} from "@/mocks/admin/products/list";
import { getProductOptions } from "@/mocks/admin/products/options";
import type { MockRoute } from "@/types/mocks/handler";

// Staff routes (A1, plan 16; API-CONTRACTS "Admin"), mocks only.
export const ADMIN_ROUTES: MockRoute[] = [
  { method: "POST", pattern: "/admin/auth/login", handler: staffLogin },
  { method: "POST", pattern: "/admin/auth/verify-2fa", handler: staffVerify },
  { method: "POST", pattern: "/admin/auth/refresh", handler: staffRefresh },
  { method: "POST", pattern: "/admin/auth/logout", handler: staffLogout },
  { method: "GET", pattern: "/admin/auth/me", handler: staffMe },
  {
    method: "PATCH",
    pattern: "/admin/me/preferences",
    handler: updateStaffPreferences,
  },
  { method: "GET", pattern: "/admin/overview", handler: getOverview },
  { method: "GET", pattern: "/admin/audit", handler: listAudit },
  { method: "GET", pattern: "/admin/products", handler: listAdminProducts },
  {
    method: "GET",
    pattern: "/admin/products/options",
    handler: getProductOptions,
  },
  {
    method: "GET",
    pattern: "/admin/products/export",
    handler: exportAdminProducts,
  },
  {
    method: "POST",
    pattern: "/admin/products/bulk",
    handler: bulkAdminProducts,
  },
  {
    method: "GET",
    pattern: "/demo/admin-accounts",
    handler: getDemoStaffAccounts,
  },
];
