import type { NewItem } from "@/types/components/layout/admin-workspace";

// The "New" button of the top bar (plan 26 D), in the order staff need them. `add=1` opens the form
// of a list that has no page for a new entry.
export const NEW_ITEMS: readonly NewItem[] = [
  {
    id: "order",
    href: "/admin/orders/new",
    permission: "orders.create",
    module: "orderDesk",
  },
  {
    id: "product",
    href: "/admin/products/new",
    permission: "products.create",
  },
  {
    id: "customer",
    href: "/admin/customers/new",
    permission: "customers.create",
    module: "customers",
  },
  {
    id: "expense",
    href: "/admin/expenses?add=1",
    permission: "expenses.create",
    module: "expenses",
  },
  {
    id: "purchase",
    href: "/admin/purchases/new",
    permission: "purchases.create",
    module: "purchasing",
  },
  {
    id: "discount",
    href: "/admin/discounts/new",
    permission: "promotions.create",
    module: "discounts",
  },
  {
    id: "task",
    href: "/admin/tasks?add=1",
    permission: "tasks.create",
    module: "tasks",
  },
];
