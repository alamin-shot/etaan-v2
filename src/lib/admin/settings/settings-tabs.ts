import "server-only";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SettingsTab } from "@/types/components/pages/admin-settings";

// The settings pages side by side; those of a part that is off are left out.
export async function settingsTabs(): Promise<SettingsTab[]> {
  const [{ tabs }, billing, work] = await Promise.all([
    getDictionary("adminSettings"),
    getDictionary("adminBilling"),
    getDictionary("adminWork"),
  ]);
  const all: (SettingsTab & { on: boolean })[] = [
    { id: "store", label: tabs.store, href: "/admin/settings", on: true },
    {
      id: "delivery",
      label: tabs.delivery,
      href: "/admin/settings/delivery",
      on: true,
    },
    {
      id: "invoice",
      label: billing.settings.tab,
      href: "/admin/settings/invoice",
      on: isModuleOn("billing"),
    },
    {
      id: "lists",
      label: tabs.lists,
      href: "/admin/settings/lists",
      on: isModuleOn("lists"),
    },
    {
      id: "messages",
      label: work.messages.tab,
      href: "/admin/settings/messages",
      on: isModuleOn("messages"),
    },
  ];
  return all.filter(({ on }) => on);
}
