const PAGES = {
  products: "/admin/products",
  categories: "/admin/categories",
  collections: "/admin/collections",
  discounts: "/admin/discounts",
  "flash-sales": "/admin/discounts/flash-sales",
  suppliers: "/admin/suppliers",
  purchases: "/admin/purchases",
  pages: "/admin/content/pages",
  "size-guides": "/admin/content/size-guides",
  roles: "/admin/staff/roles",
  orders: "/admin/orders",
  customers: "/admin/customers",
} as const;
// Kinds that are changed in a list, not on a page of their own.
const LISTS = {
  couriers: "/admin/delivery",
  expenses: "/admin/expenses",
  messages: "/admin/settings/messages",
  tasks: "/admin/tasks",
  home: "/admin/content/home",
  menu: "/admin/content/menu",
} as const;

const hasPage = (kind: string): kind is keyof typeof PAGES => kind in PAGES;
const hasList = (kind: string): kind is keyof typeof LISTS => kind in LISTS;

// Where staff open a thing of any kind; null when there is no such place.
export function itemHref(kind: string, id: string) {
  if (hasPage(kind)) return `${PAGES[kind]}/${id}` as const;
  return hasList(kind) ? LISTS[kind] : null;
}
