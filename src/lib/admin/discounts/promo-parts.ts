import "server-only";

import { productCategoryNames } from "@/lib/admin/content/product-category-names";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";
import type { PromoParts } from "@/types/components/pages/admin-discount";

// What the scope, picture and category fields need (plan 27); null while the backend doesn't have them.
export async function promoParts(): Promise<PromoParts | null> {
  if (!isModuleOn("promoTools")) return null;
  const [admin, content, tree] = await Promise.all([
    getDictionary("admin"),
    getDictionary("adminContent"),
    getCategoryTreeCached(),
  ]);
  const { desktop, desktopHint, mobile, mobileHint, href, hrefHint } =
    content.home.fields;
  return {
    categories: tree.ok ? productCategoryNames(tree.data) : [],
    picker: admin.picker,
    banner: {
      photos: admin.productEditor.photos,
      t: { desktop, desktopHint, mobile, mobileHint, href, hrefHint },
    },
  };
}
