import type admin from "@/messages/en/admin.json";
import type auth from "@/messages/en/auth.json";
import type cart from "@/messages/en/cart.json";
import type catalog from "@/messages/en/catalog.json";
import type checkout from "@/messages/en/checkout.json";
import type common from "@/messages/en/common.json";
import type consent from "@/messages/en/consent.json";
import type content from "@/messages/en/content.json";
import type errors from "@/messages/en/errors.json";
import type footer from "@/messages/en/footer.json";
import type header from "@/messages/en/header.json";
import type menu from "@/messages/en/menu.json";
import type orders from "@/messages/en/orders.json";
import type product from "@/messages/en/product.json";
import type search from "@/messages/en/search.json";
import type seo from "@/messages/en/seo.json";

// The English JSON files define the keys and text (English only, D-238).
export type Messages = {
  admin: typeof admin;
  auth: typeof auth;
  cart: typeof cart;
  catalog: typeof catalog;
  checkout: typeof checkout;
  common: typeof common;
  consent: typeof consent;
  content: typeof content;
  errors: typeof errors;
  footer: typeof footer;
  header: typeof header;
  menu: typeof menu;
  orders: typeof orders;
  product: typeof product;
  search: typeof search;
  seo: typeof seo;
};

export type Namespace = keyof Messages;

export type MessageLoaders = {
  [N in Namespace]: () => Promise<{ default: Messages[N] }>;
};
