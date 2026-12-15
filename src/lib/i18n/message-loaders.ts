import type { Locale } from "@/types/i18n/locale";
import type { MessageLoaders } from "@/types/i18n/messages";

// One loader per language and namespace, so a page loads only the text it uses (Part 1 §2).
export const MESSAGE_LOADERS: Record<Locale, MessageLoaders> = {
  en: {
    auth: () => import("@/messages/en/auth.json"),
    catalog: () => import("@/messages/en/catalog.json"),
    common: () => import("@/messages/en/common.json"),
    content: () => import("@/messages/en/content.json"),
    errors: () => import("@/messages/en/errors.json"),
    footer: () => import("@/messages/en/footer.json"),
    header: () => import("@/messages/en/header.json"),
    menu: () => import("@/messages/en/menu.json"),
    product: () => import("@/messages/en/product.json"),
    search: () => import("@/messages/en/search.json"),
    seo: () => import("@/messages/en/seo.json"),
  },
  bn: {
    auth: () => import("@/messages/bn/auth.json"),
    catalog: () => import("@/messages/bn/catalog.json"),
    common: () => import("@/messages/bn/common.json"),
    content: () => import("@/messages/bn/content.json"),
    errors: () => import("@/messages/bn/errors.json"),
    footer: () => import("@/messages/bn/footer.json"),
    header: () => import("@/messages/bn/header.json"),
    menu: () => import("@/messages/bn/menu.json"),
    product: () => import("@/messages/bn/product.json"),
    search: () => import("@/messages/bn/search.json"),
    seo: () => import("@/messages/bn/seo.json"),
  },
};
