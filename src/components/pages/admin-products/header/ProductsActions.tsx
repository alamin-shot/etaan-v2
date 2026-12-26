import { DownloadLink, HeaderLink } from "@/components/shared/admin";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { parseProductParams } from "@/lib/admin/products/parse-product-params";
import {
  productsHref,
  productsSearch,
} from "@/lib/admin/products/products-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ProductsViewProps } from "@/types/components/pages/admin-products";

// "Export CSV" (the current filters; a file download, not a page) and "New product", each only
// for the roles that may use it.
export async function ProductsActions({ searchParams }: ProductsViewProps) {
  const query = parseProductParams(await searchParams);
  const [staff, { products: t }, tools, changes] = await Promise.all([
    requirePermission("products.view", productsHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminProductTools"),
    getDictionary("adminProductChanges"),
  ]);
  const canCreate = staff.permissions.includes("products.create");
  return (
    <div className="flex flex-wrap items-center gap-3">
      {staff.permissions.includes("products.export") ? (
        <DownloadLink href={`/admin/products/export${productsSearch(query)}`}>
          {t.export}
        </DownloadLink>
      ) : null}
      {staff.permissions.includes("products.approve") &&
      isModuleOn("productChanges") ? (
        <HeaderLink href="/admin/products/changes">
          {changes.list.open}
        </HeaderLink>
      ) : null}
      {canCreate && isModuleOn("productTools") ? (
        <HeaderLink href="/admin/products/import">
          {tools.import.open}
        </HeaderLink>
      ) : null}
      {canCreate ? (
        <Button
          href="/admin/products/new"
          size="sm"
          iconLeft={<Icon name="plus" />}
        >
          {t.new}
        </Button>
      ) : null}
    </div>
  );
}
