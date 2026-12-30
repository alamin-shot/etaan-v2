import { HomeForm } from "./HomeForm";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { collectionChoices } from "@/lib/admin/content/collection-choices";
import { categoryNames } from "@/lib/admin/content/category-names";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";
import { adminHomeSchema } from "@/validations/api/admin/home-schemas";

// The saved sections, and the categories a product row can show.
export async function HomeEditorData() {
  const [staff, admin, t, catalog, tree, collections, result] =
    await Promise.all([
      requirePermission("content.view", "/admin/content/home"),
      getDictionary("admin"),
      getDictionary("adminContent"),
      getDictionary("catalog"),
      getCategoryTreeCached(),
      collectionChoices(),
      staffData(
        { method: "GET", path: "/admin/content/home" },
        adminHomeSchema,
      ),
    ]);
  return (
    <HomeForm
      home={pageData(result, "Home page")}
      canSave={staff.permissions.includes("content.edit")}
      categories={tree.ok ? categoryNames(tree.data) : []}
      collections={collections}
      sorts={[
        { value: "newest", label: catalog.sortNewest },
        { value: "best_selling", label: catalog.sortBestSelling },
        { value: "price_asc", label: catalog.sortPriceAsc },
        { value: "price_desc", label: catalog.sortPriceDesc },
        { value: "name_asc", label: catalog.sortNameAsc },
      ]}
      videos={isModuleOn("bannerVideo")}
      photos={admin.productEditor.photos}
      t={t}
      ui={uiText(admin)}
    />
  );
}
