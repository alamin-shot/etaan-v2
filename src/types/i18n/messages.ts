import type auth from "@/messages/en/auth.json";
import type catalog from "@/messages/en/catalog.json";
import type common from "@/messages/en/common.json";
import type content from "@/messages/en/content.json";
import type errors from "@/messages/en/errors.json";
import type footer from "@/messages/en/footer.json";
import type header from "@/messages/en/header.json";
import type menu from "@/messages/en/menu.json";
import type product from "@/messages/en/product.json";
import type search from "@/messages/en/search.json";
import type seo from "@/messages/en/seo.json";

// English is the source of truth for keys; Bangla must match (unit test, D-208).
export type Messages = {
  auth: typeof auth;
  catalog: typeof catalog;
  common: typeof common;
  content: typeof content;
  errors: typeof errors;
  footer: typeof footer;
  header: typeof header;
  menu: typeof menu;
  product: typeof product;
  search: typeof search;
  seo: typeof seo;
};

export type Namespace = keyof Messages;

export type MessageLoaders = {
  [N in Namespace]: () => Promise<{ default: Messages[N] }>;
};
