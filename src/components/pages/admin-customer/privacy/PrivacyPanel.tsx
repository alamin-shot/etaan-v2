import { EraseCustomer } from "./EraseCustomer";
import { JoinCustomer } from "./JoinCustomer";
import { Panel } from "@/components/shared/admin";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { PrivacyPanelProps } from "@/types/admin/privacy";

// What only the Owner may do with a person's record (plan 26 E).
export async function PrivacyPanel({
  customer,
  permissions,
  admin,
}: PrivacyPanelProps) {
  if (!isModuleOn("privacy")) return null;
  if (!permissions.includes("customers.delete")) return null;
  const { privacy: t } = await getDictionary("adminWork");
  const all = { customer, t, ui: uiText(admin) };
  return (
    <Panel id="customer-privacy" title={t.heading} description={t.hint}>
      <div className="flex flex-wrap gap-3 p-5">
        <JoinCustomer {...all} />
        <EraseCustomer {...all} />
      </div>
    </Panel>
  );
}
