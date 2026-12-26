import type { AuditEntry } from "@/types/api/admin/overview";

const BASE = {
  order: "/admin/orders",
  product: "/admin/products",
  category: "/admin/categories",
  "page-seo": "/admin/seo/pages",
  customer: "/admin/customers",
  return: "/admin/returns",
  discount: "/admin/discounts",
  flashSale: "/admin/discounts/flash-sales",
  sizeGuide: "/admin/content/size-guides",
  payout: "/admin/billing/payouts",
  supplier: "/admin/suppliers",
  purchase: "/admin/purchases",
  collection: "/admin/collections",
  role: "/admin/staff/roles",
} as const;

const hasPage = (type: string): type is keyof typeof BASE => type in BASE;

// The page of the changed item; null when it has none or is gone.
export function entityHref({ entity, action }: AuditEntry) {
  if (action === "deleted" || !hasPage(entity.type)) return null;
  return `${BASE[entity.type]}/${entity.id}` as const;
}
