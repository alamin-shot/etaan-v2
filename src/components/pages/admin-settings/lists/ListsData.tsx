import { ListForm } from "./ListForm";
import { TabLinks } from "@/components/ui/tabs";
import { LIST_KINDS } from "@/constants/admin/lists";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { choiceListsSchema } from "@/validations/api/admin/choice-list-schemas";
import type { ListsDataProps } from "@/types/components/pages/admin-lists";

const HREF = "/admin/settings/lists";

// One list at a time: ?list=colours. The first one when the address names none.
export async function ListsData({ searchParams }: ListsDataProps) {
  const asked = (await searchParams).list;
  const kind = LIST_KINDS.find((id) => id === asked) ?? LIST_KINDS[0];
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("settings.view", `${HREF}?list=${kind}`),
    getDictionary("admin"),
    getDictionary("adminLists"),
    staffData({ method: "GET", path: "/admin/lists" }, choiceListsSchema),
  ]);
  const { lists } = pageData(result, "Lists");
  const list = lists.find((one) => one.kind === kind);
  return (
    <>
      <p className="text-sm text-fg-muted">{t.hint}</p>
      <TabLinks
        label={t.choose}
        value={kind}
        items={LIST_KINDS.map((id) => ({
          id,
          label: t.kinds[id],
          href: `${HREF}?list=${id}` as const,
        }))}
      />
      {list ? (
        <ListForm
          key={kind}
          list={list}
          canSave={staff.permissions.includes("settings.edit")}
          t={t}
          ui={uiText(admin)}
        />
      ) : null}
    </>
  );
}
