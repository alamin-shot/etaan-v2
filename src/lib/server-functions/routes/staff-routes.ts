import "server-only";

import { staffLogin } from "@/lib/api-handlers/admin/staff-login";
import { staffLogout } from "@/lib/api-handlers/admin/staff-logout";
import {
  staffOrderContact,
  staffOrderMove,
  staffOrderNote,
  staffOrdersSettle,
} from "@/lib/api-handlers/admin/staff-orders";
import {
  staffPageSeo,
  staffPageSeoList,
} from "@/lib/api-handlers/admin/staff-page-seo";
import { staffPreferences } from "@/lib/api-handlers/admin/staff-preferences";
import {
  staffAudit,
  staffMe,
  staffOrders,
  staffOverview,
} from "@/lib/api-handlers/admin/staff-reads";
import { staffRefresh } from "@/lib/api-handlers/admin/staff-refresh";
import { staffVerify } from "@/lib/api-handlers/admin/staff-verify";
import { STAFF_CATALOG_ROUTES } from "@/lib/server-functions/routes/staff-catalog-routes";
import { STAFF_MODULE_ROUTES } from "@/lib/server-functions/routes/staff-module-routes";
import { STAFF_PRODUCT_ROUTES } from "@/lib/server-functions/routes/staff-product-routes";
import type { ServerRoute } from "@/types/server-functions/server-call";

// Everything the staff console may ask our server (D-297). Each handler checks same origin, the
// staff session and the permission itself.
export const STAFF_ROUTES: readonly ServerRoute[] = [
  { method: "GET", pattern: "/auth/me", handler: staffMe },
  { method: "POST", pattern: "/auth/login", handler: staffLogin },
  { method: "POST", pattern: "/auth/verify-2fa", handler: staffVerify },
  { method: "POST", pattern: "/auth/refresh", handler: staffRefresh },
  { method: "POST", pattern: "/auth/logout", handler: staffLogout },
  { method: "PATCH", pattern: "/me/preferences", handler: staffPreferences },
  { method: "GET", pattern: "/overview", handler: staffOverview },
  { method: "GET", pattern: "/audit", handler: staffAudit },
  { method: "GET", pattern: "/orders", handler: staffOrders },
  { method: "POST", pattern: "/orders/settle", handler: staffOrdersSettle },
  {
    method: "PATCH",
    pattern: "/orders/:id/contact",
    handler: (request, { id = "" }) => staffOrderContact(request, id),
  },
  {
    method: "POST",
    pattern: "/orders/:id/notes",
    handler: (request, { id = "" }) => staffOrderNote(request, id),
  },
  {
    method: "POST",
    pattern: "/orders/:id/status",
    handler: (request, { id = "" }) => staffOrderMove(request, id),
  },
  { method: "GET", pattern: "/seo/pages", handler: staffPageSeoList },
  {
    method: "GET",
    pattern: "/seo/pages/:type/:id",
    handler: (request, { type = "", id = "" }) =>
      staffPageSeo(request, type, id),
  },
  {
    method: "PUT",
    pattern: "/seo/pages/:type/:id",
    handler: (request, { type = "", id = "" }) =>
      staffPageSeo(request, type, id),
  },
  ...STAFF_CATALOG_ROUTES,
  ...STAFF_PRODUCT_ROUTES,
  ...STAFF_MODULE_ROUTES,
];
