import { ProductFilters } from "./filters/ProductFilters";
import { ProductsBar } from "./header/ProductsBar";
import { ProductsSummary } from "./summary/ProductsSummary";
import { ProductPanel } from "./panel/ProductPanel";
import { ProductsNotice } from "./table/ProductsNotice";
import { ProductsTable } from "./table/ProductsTable";
import { ListEmpty, ListPager } from "@/components/shared/admin/list";
import { ItemProblems } from "@/components/shared/admin/list/tools/ItemProblems";
import { ListViews } from "@/components/shared/admin/list/views/ListViews";
import { PanelFrame } from "@/components/shared/admin/side-panel";
import { Button } from "@/components/ui/button";
import { panelId } from "@/lib/admin/list/panel-param";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { changeSetup } from "@/lib/admin/products/change-setup";
import { displayRows } from "@/lib/admin/products/display-rows";
import { parseProductParams } from "@/lib/admin/products/parse-product-params";
import { productsHref } from "@/lib/admin/products/products-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { readWorkspace } from "@/lib/admin/workspace/read-workspace";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";
import { adminProductListSchema } from "@/validations/api/admin/product-schemas";
import type { ProductsViewProps } from "@/types/components/pages/admin-products";

// Counts, filters and rows for the URL; the permission check and the data load side by side.
export async function ProductsData({ searchParams }: ProductsViewProps) {
  const params = await searchParams;
  const query = parseProductParams(params);
  const panel = panelId(params);
  const [{ permissions }, t, tools, workspace, list, options] =
    await Promise.all([
      requirePermission("products.view", productsHref(query, query.page)),
      getDictionary("admin"),
      getDictionary("adminTools"),
      readWorkspace(),
      staffData(
        { method: "GET", path: "/admin/products", query },
        adminProductListSchema,
      ),
      staffData(
        { method: "GET", path: "/admin/products/options" },
        productOptionsSchema,
      ),
    ]);
  if (!list.ok) throw new Error(`Products failed: ${list.error.code}`);
  if (!options.ok) throw new Error(`Options failed: ${options.error.code}`);
  const { items, page, pageSize, total, summary } = list.data;
  const changes = await changeSetup(permissions, options.data, t);
  return (
    <>
      <ProductsSummary summary={summary} current={productsHref(query)} t={t} />
      <ListViews
        list="products"
        views={workspace && (workspace.views.products ?? [])}
        t={tools.views}
        ui={uiText(t)}
      />
      <ProductFilters options={options.data} t={t} />
      <ProductsBar page={page} pageSize={pageSize} total={total} t={t} />
      <div className="flex flex-col gap-3">
        <ProductsNotice />
        <ItemProblems t={tools.items} />
        {items.length ? (
          <ProductsTable
            rows={displayRows(items, t.today)}
            categories={options.data.editorCategories}
            peek={tools.panel}
            bin={isModuleOn("listTools")}
            tools={tools.items}
            changes={changes}
            t={t}
          />
        ) : (
          <ListEmpty text={t.list.noResults}>
            <Button href={productsHref({})} variant="outline" size="sm">
              {t.list.clearFilters}
            </Button>
          </ListEmpty>
        )}
      </div>
      <PanelFrame
        id={panel}
        title={tools.panel.product}
        ids={items.map(({ id }) => id)}
        t={tools.panel}
      >
        {panel ? <ProductPanel id={panel} admin={t} t={tools.panel} /> : null}
      </PanelFrame>
      <ListPager
        page={query.page}
        hrefFor={(n) => productsHref(query, n)}
        total={total}
        pageSize={pageSize}
        t={t.list}
      />
    </>
  );
}
