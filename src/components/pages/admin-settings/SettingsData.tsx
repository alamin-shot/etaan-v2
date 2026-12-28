import { DeliveryForm } from "./forms/DeliveryForm";
import { StoreForm } from "./forms/StoreForm";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { settingsSchema } from "@/validations/api/admin/settings-schemas";
import type { SettingsDataProps } from "@/types/components/pages/admin-settings";

// The saved settings in the chosen form. The permission check and the data load side by side.
export async function SettingsData({ section }: SettingsDataProps) {
  const path = section === "store" ? "" : "/delivery";
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("settings.view", `/admin/settings${path}`),
    getDictionary("admin"),
    getDictionary("adminSettings"),
    staffData({ method: "GET", path: "/admin/settings" }, settingsSchema),
  ]);
  const { store, delivery } = pageData(result, "Settings");
  const common = {
    canSave: staff.permissions.includes("settings.edit"),
    t,
    ui: uiText(admin),
  };
  return section === "store" ? (
    <StoreForm
      store={store}
      brand={
        isModuleOn("brand")
          ? {
              photos: admin.productEditor.photos,
              withBanners: isModuleOn("content"),
            }
          : null
      }
      {...common}
    />
  ) : (
    <DeliveryForm delivery={delivery} {...common} />
  );
}
