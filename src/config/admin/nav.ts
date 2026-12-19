import type { AdminNavItem } from "@/types/admin/nav";

// Sidebar and ⌘K pages (D-250 Q4, D-251): only modules that are built. Each item shows only to
// roles with its permission (a UI hint; the page checks again on the server, D-149).
export const ADMIN_NAV: readonly AdminNavItem[] = [
  {
    id: "overview",
    href: "/admin",
    icon: "view-grid",
    permission: "overview.view",
  },
  {
    id: "products",
    href: "/admin/products",
    icon: "tag",
    permission: "products.view",
  },
  {
    id: "categories",
    href: "/admin/categories",
    icon: "menu",
    permission: "categories.view",
  },
];
