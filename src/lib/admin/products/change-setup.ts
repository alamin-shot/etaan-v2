import "server-only";

import { collectionChoices } from "@/lib/admin/content/collection-choices";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { quickAdd } from "@/lib/admin/quick-add/quick-add-setup";
import { stockEditText } from "@/lib/admin/stock/stock-edit-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ProductOptions } from "@/types/api/admin/products";
import type { ProductChangeSetup } from "@/types/components/pages/admin-product-change-parts";
import type { AdminMessages } from "@/types/forms/admin";

// What quick edits and changes to many products need; null while they are off or not allowed.
export async function changeSetup(
  permissions: readonly string[],
  { seasons, colours }: ProductOptions,
  admin: AdminMessages,
): Promise<ProductChangeSetup | null> {
  const many = permissions.includes("products.approve");
  if (!isModuleOn("productChanges")) return null;
  if (!many && !permissions.includes("products.edit")) return null;
  const [t, tStock, collections, addCollection] = await Promise.all([
    getDictionary("adminProductChanges"),
    getDictionary("adminStock"),
    many ? collectionChoices() : [],
    many ? quickAdd("collection") : null,
  ]);
  const stock = stockEditText(admin, tStock);
  const choices = { seasons, colours, collections, addCollection };
  return { many, ...choices, stock, t };
}
