import { InvoiceData } from "./InvoiceData";
import { SettingsData } from "./SettingsData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { TabLinks } from "@/components/ui/tabs";
import { settingsTabs } from "@/lib/admin/settings/settings-tabs";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SettingsViewProps } from "@/types/components/pages/admin-settings";

// /admin/settings and /admin/settings/delivery: tabs, one form each.
export async function SettingsView({ section, children }: SettingsViewProps) {
  const t = await getDictionary("adminSettings");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      skeleton={<EditorSkeleton />}
      narrow
    >
      <TabLinks
        label={t.tabs.label}
        value={section}
        items={await settingsTabs()}
      />
      {children}
      {section === "invoice" ? <InvoiceData /> : null}
      {section === "store" || section === "delivery" ? (
        <SettingsData section={section} />
      ) : null}
    </ModulePage>
  );
}
