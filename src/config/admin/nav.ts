import type { AdminNavItem } from "@/types/admin/nav";

// In menu order; items of one group stand together (D-310). Sidebar and ⌘K pages (D-250 Q4, D-251): only modules that are built. Each item shows only to
// roles with its permission (a UI hint; the page checks again on the server, D-149).
export const ADMIN_NAV: readonly AdminNavItem[] = [
  {
    id: "overview",
    href: "/admin",
    icon: "dashboard",
    permission: "overview.view",
  },
  {
    id: "orders",
    group: "sell",
    href: "/admin/orders",
    icon: "cart",
    permission: "orders.view",
  },
  {
    id: "products",
    group: "catalogue",
    href: "/admin/products",
    icon: "box",
    permission: "products.view",
  },
  {
    id: "categories",
    group: "catalogue",
    href: "/admin/categories",
    icon: "folder",
    permission: "categories.view",
  },
  {
    id: "seo",
    group: "shop",
    href: "/admin/seo",
    icon: "search",
    permission: "seo.view",
  },
];
