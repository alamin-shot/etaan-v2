import { AccountData } from "./AccountData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /admin/account: the signed-in staff member's own page.
export async function AccountView() {
  const { account: t } = await getDictionary("adminOffice");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      skeleton={<EditorSkeleton />}
      narrow
    >
      <AccountData />
    </ModulePage>
  );
}
