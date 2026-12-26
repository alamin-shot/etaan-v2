import { navItem as item } from "@/config/admin/nav-item";
import { NAV_CATALOGUE } from "@/config/admin/nav-catalogue";
import { NAV_SELL } from "@/config/admin/nav-sell";
import { ROLES_HREF } from "@/lib/admin/roles/roles-href";
import type { AdminNavItem } from "@/types/admin/nav";

// Sidebar and Ctrl K pages in menu order; items of one group stand together (D-310). Each item shows
// only to roles with its permission (a UI hint; the page checks again on the server, D-149), and
// the parts that wait for the backend only once they are switched on (D-312).
export const ADMIN_NAV: readonly AdminNavItem[] = [
  item(undefined, "overview", "/admin", "dashboard", "overview.view"),
  item(undefined, "tasks", "/admin/tasks", "check", "tasks.view", "tasks"),
  ...NAV_SELL,
  ...NAV_CATALOGUE,
  item(
    "shop",
    "content",
    "/admin/content",
    "receipt",
    "content.view",
    "content",
  ),
  item("shop", "media", "/admin/media", "image", "media.view", "media"),
  item("shop", "seo", "/admin/seo", "search", "seo.view"),
  {
    ...item("team", "staff", "/admin/staff", "users", "staff.view", "staff"),
    except: ROLES_HREF,
  },
  item("team", "roles", ROLES_HREF, "key", "staff.view", "roles"),
  item("system", "audit", "/admin/activity", "clock", "audit.view"),
  item("system", "bin", "/admin/bin", "trash", "bin.view", "listTools"),
  item(
    "system",
    "settings",
    "/admin/settings",
    "sliders",
    "settings.view",
    "settings",
  ),
];
