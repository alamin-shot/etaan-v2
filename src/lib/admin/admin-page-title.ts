import "server-only";

import type { Metadata } from "next";

import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { AdminMessages } from "@/types/forms/admin";

// Metadata of an admin page: its title only (the layout adds "· {brand} Admin" and noindex).
export async function adminPageTitle(
  key: keyof Pick<
    AdminMessages,
    | "loginTitle"
    | "twoFactorTitle"
    | "overviewTitle"
    | "productsTitle"
    | "ordersTitle"
    | "orderTitle"
    | "invoiceTitle"
    | "packingSlipTitle"
    | "productNewTitle"
    | "productEditTitle"
    | "categoriesTitle"
    | "categoryNewTitle"
    | "categoryEditTitle"
    | "seoPagesTitle"
    | "seoPageTitle"
    | "forbiddenTitle"
    | "notFoundTitle"
  >,
): Promise<Metadata> {
  const t = await getDictionary("admin");
  return { title: t[key] };
}
