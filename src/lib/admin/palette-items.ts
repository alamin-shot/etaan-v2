import { orderHref } from "@/lib/admin/orders/orders-href";
import { productEditorHref } from "@/lib/admin/products/editor-values";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import type { AdminNavItem } from "@/types/admin/nav";
import type { PaletteItem } from "@/types/admin/palette";
import type { AdminOrderRow } from "@/types/api/admin/orders";
import type { AdminProductRow } from "@/types/api/admin/products";
import type { AdminMessages } from "@/types/forms/admin";

const SHOWN = 5;

// The admin pages whose name contains the text.
export const pageItems = (
  items: readonly AdminNavItem[],
  query: string,
  t: AdminMessages,
): PaletteItem[] =>
  items
    .map(({ id, icon, href }) => ({
      id,
      group: "pages" as const,
      label: t.nav[id],
      icon,
      href,
    }))
    .filter(({ label }) =>
      label.toLowerCase().includes(query.trim().toLowerCase()),
    );

export const orderItems = (
  rows: readonly AdminOrderRow[],
  t: AdminMessages,
): PaletteItem[] =>
  rows.slice(0, SHOWN).map(({ id, number, customer, status }) => ({
    id: `order-${id}`,
    group: "orders",
    label: number,
    detail: [
      customer.name,
      toLocalPhone(customer.phone),
      t.orders.delivery[status.delivery],
    ].join(" · "),
    icon: "cart",
    href: orderHref(id),
  }));

export const productItems = (
  rows: readonly AdminProductRow[],
  t: AdminMessages,
): PaletteItem[] =>
  rows.slice(0, SHOWN).map(({ id, name, category, status }) => ({
    id: `product-${id}`,
    group: "products",
    label: name,
    detail: `${category.name} · ${t.productStatus[status]}`,
    icon: "box",
    href: productEditorHref(id),
  }));
