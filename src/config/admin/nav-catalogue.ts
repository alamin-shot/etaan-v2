import { navItem as item } from "@/config/admin/nav-item";
import type { AdminNavItem } from "@/types/admin/nav";

// The menu's "Catalogue" group.
export const NAV_CATALOGUE: readonly AdminNavItem[] = [
  item("catalogue", "products", "/admin/products", "box", "products.view"),
  item(
    "catalogue",
    "categories",
    "/admin/categories",
    "folder",
    "categories.view",
  ),
  item(
    "catalogue",
    "collections",
    "/admin/collections",
    "grid",
    "categories.view",
    "productTools",
  ),
  item("catalogue", "inventory", "/admin/stock", "layers", "inventory.view"),
  item(
    "catalogue",
    "purchases",
    "/admin/purchases",
    "clipboard",
    "purchases.view",
    "purchasing",
  ),
  item(
    "catalogue",
    "suppliers",
    "/admin/suppliers",
    "store",
    "purchases.view",
    "purchasing",
  ),
];
