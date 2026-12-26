import { MenuBack } from "./MenuBack";
import { MenuForm } from "./MenuForm";
import { TabLinks } from "@/components/ui/tabs";
import { MENU_PARTS } from "@/constants/admin/shop-menu";
import { linkTargets } from "@/lib/admin/content/link-targets";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { menuSchema } from "@/validations/api/admin/shop-menu-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

const HREF = "/admin/content/menu";

// One part at a time: ?part=women.
export async function MenuEditorData({ searchParams }: SearchViewProps) {
  const asked = (await searchParams).part;
  const id = MENU_PARTS.find((one) => one === asked) ?? MENU_PARTS[0];
  const [staff, admin, t, targets, result] = await Promise.all([
    requirePermission("content.view", `${HREF}?part=${id}`),
    getDictionary("admin"),
    getDictionary("adminShopMenu"),
    linkTargets(),
    staffData({ method: "GET", path: HREF }, menuSchema),
  ]);
  const part = pageData(result, "Menu").parts.find((one) => one.id === id);
  const canSave = staff.permissions.includes("content.edit");
  const ui = uiText(admin);
  return (
    <>
      <TabLinks
        label={t.tabs}
        value={id}
        items={MENU_PARTS.map((one) => ({
          id: one,
          label: t.parts[one],
          href: `${HREF}?part=${one}` as const,
        }))}
      />
      {part ? (
        <MenuForm
          key={`${id}-${part.version}`}
          {...{ part, targets, canSave, t, ui }}
        />
      ) : null}
      {part?.hasPrevious && canSave ? (
        <MenuBack part={{ id, version: part.version }} t={t} ui={ui} />
      ) : null}
    </>
  );
}
