import "server-only";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { quickAdd } from "@/lib/admin/quick-add/quick-add-setup";
import type {
  EditorPermissions,
  ProductAdds,
} from "@/types/components/pages/admin-product-editor";

// What this person may do in the product editor, with the parts that are switched on.
export function editorAccess(
  permissions: readonly string[],
): EditorPermissions {
  return {
    edit: permissions.includes("products.edit"),
    create: permissions.includes("products.create"),
    delete: permissions.includes("products.delete"),
    stock: permissions.includes("inventory.edit"),
    details: isModuleOn("productDetails"),
    planned: isModuleOn("productTools"),
  };
}

/** What they may add without leaving it. */
export async function editorAdds(): Promise<ProductAdds> {
  const [category, colour] = await Promise.all([
    quickAdd("category"),
    quickAdd("colour"),
  ]);
  return { category, colour };
}
