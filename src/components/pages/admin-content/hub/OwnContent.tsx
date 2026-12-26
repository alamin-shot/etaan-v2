import { HubPanel } from "./HubPanel";
import { NewGuide } from "./NewGuide";
import { NewPage } from "./NewPage";
import { ItemMenu } from "@/components/shared/admin/list/tools/ItemMenu";
import { allowedActions } from "@/lib/admin/items/item-permission";
import { listChoices } from "@/lib/admin/lists/list-choices";
import { pageData } from "@/lib/admin/page-data";
import { requireStaff } from "@/lib/admin/require-staff";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  adminGuideListSchema,
  adminPageListSchema,
} from "@/validations/api/admin/own-content-schemas";

// Pages and size guides with "Add" and ⋯ (plan 26 C). The seven fixed pages have no menu.
export async function OwnContent() {
  const [staff, admin, t, { items: text }, pages, guides, sizeSets] =
    await Promise.all([
      requireStaff("/admin/content"),
      getDictionary("admin"),
      getDictionary("adminContent"),
      getDictionary("adminTools"),
      staffData(
        { method: "GET", path: "/admin/content/pages" },
        adminPageListSchema,
      ),
      staffData(
        { method: "GET", path: "/admin/content/size-guides" },
        adminGuideListSchema,
      ),
      listChoices({ kind: "size-sets", ids: [], names: {} }),
    ]);
  const canAdd = staff.permissions.includes("content.create");
  const ui = uiText(admin);
  const actions = (kind: "pages" | "size-guides") =>
    allowedActions(kind, staff.permissions);
  const all = pageData(guides, "Size guides").items;
  return (
    <>
      <HubPanel
        id="content-pages"
        title={t.groups.pages}
        action={canAdd ? <NewPage t={t} ui={ui} /> : null}
        items={pageData(pages, "Pages").items.map((page) => ({
          href: `/admin/content/pages/${page.slug}`,
          label: page.title,
          text: page.hidden ? t.own.hidden : undefined,
          menu: page.fixed ? null : (
            <ItemMenu
              kind="pages"
              actions={actions("pages")}
              row={{ id: page.slug, name: page.title, active: !page.hidden }}
              t={text}
            />
          ),
        }))}
      />
      <HubPanel
        id="content-guides"
        title={t.groups.guides}
        action={
          canAdd ? (
            <NewGuide
              guides={all.map(({ id, title }) => ({ value: id, label: title }))}
              sizeSets={sizeSets.options}
              t={t}
              ui={ui}
            />
          ) : null
        }
        items={all.map(({ id, title }) => ({
          href: `/admin/content/size-guides/${id}`,
          label: title,
          menu: (
            <ItemMenu
              kind="size-guides"
              actions={actions("size-guides")}
              row={{ id, name: title }}
              t={text}
            />
          ),
        }))}
      />
    </>
  );
}
