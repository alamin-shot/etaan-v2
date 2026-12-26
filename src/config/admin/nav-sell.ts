import { navItem as item } from "@/config/admin/nav-item";
import type { AdminNavItem } from "@/types/admin/nav";

// The menu's "Sell" group.
export const NAV_SELL: readonly AdminNavItem[] = [
  item("sell", "orders", "/admin/orders", "cart", "orders.view"),
  item("sell", "returns", "/admin/returns", "undo", "returns.view", "returns"),
  item(
    "sell",
    "customers",
    "/admin/customers",
    "users",
    "customers.view",
    "customers",
  ),
  item("sell", "billing", "/admin/billing", "taka", "billing.view", "billing"),
  item(
    "sell",
    "delivery",
    "/admin/delivery",
    "truck",
    "couriers.view",
    "delivery",
  ),
  item(
    "sell",
    "promotions",
    "/admin/discounts",
    "tag",
    "promotions.view",
    "discounts",
  ),
  item(
    "sell",
    "expenses",
    "/admin/expenses",
    "wallet",
    "expenses.view",
    "expenses",
  ),
  item("sell", "reports", "/admin/reports", "bars", "reports.view", "reports"),
];
