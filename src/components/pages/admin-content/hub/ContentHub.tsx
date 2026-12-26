import { FixedContent } from "./FixedContent";
import { HubPanel } from "./HubPanel";
import { OwnContent } from "./OwnContent";
import { ItemProblems } from "@/components/shared/admin/list/tools/ItemProblems";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { requirePermission } from "@/lib/admin/require-permission";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// Links to the editors, in three groups.
export async function ContentHub() {
  const [, { groups, items }, tools] = await Promise.all([
    requirePermission("content.view", "/admin/content"),
    getDictionary("adminContent"),
    getDictionary("adminTools"),
  ]);
  const own = isModuleOn("contentTools");
  return (
    <>
      <ItemProblems t={tools.items} />
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <HubPanel
          id="content-shop"
          title={groups.shop}
          items={[
            {
              href: "/admin/content/home",
              label: items.home,
              text: items.homeText,
            },
            {
              href: "/admin/content/announcement",
              label: items.announcement,
              text: items.announcementText,
            },
            ...(isModuleOn("shopMenu")
              ? [
                  {
                    href: "/admin/content/menu" as const,
                    label: items.menu,
                    text: items.menuText,
                  },
                ]
              : []),
          ]}
        />
        {own ? <OwnContent /> : <FixedContent />}
      </div>
    </>
  );
}
