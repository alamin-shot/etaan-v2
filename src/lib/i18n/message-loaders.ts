import type { MessageLoaders } from "@/types/i18n/messages";

// One loader per namespace, so a page loads only the text it uses (Part 1 §2). English only (D-238).
export const MESSAGE_LOADERS: MessageLoaders = {
  admin: () => import("@/messages/en/admin.json"),
  auth: () => import("@/messages/en/auth.json"),
  cart: () => import("@/messages/en/cart.json"),
  catalog: () => import("@/messages/en/catalog.json"),
  checkout: () => import("@/messages/en/checkout.json"),
  common: () => import("@/messages/en/common.json"),
  consent: () => import("@/messages/en/consent.json"),
  content: () => import("@/messages/en/content.json"),
  errors: () => import("@/messages/en/errors.json"),
  footer: () => import("@/messages/en/footer.json"),
  header: () => import("@/messages/en/header.json"),
  menu: () => import("@/messages/en/menu.json"),
  orders: () => import("@/messages/en/orders.json"),
  product: () => import("@/messages/en/product.json"),
  search: () => import("@/messages/en/search.json"),
  seo: () => import("@/messages/en/seo.json"),
};
