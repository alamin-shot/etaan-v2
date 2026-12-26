import { AnnouncementForm } from "./AnnouncementForm";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { adminAnnouncementSchema } from "@/validations/api/admin/content-schemas";

export async function AnnouncementData() {
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("content.view", "/admin/content/announcement"),
    getDictionary("admin"),
    getDictionary("adminContent"),
    staffData(
      { method: "GET", path: "/admin/content/announcement" },
      adminAnnouncementSchema,
    ),
  ]);
  return (
    <AnnouncementForm
      saved={pageData(result, "Announcement")}
      canSave={staff.permissions.includes("content.edit")}
      t={t}
      ui={uiText(admin)}
    />
  );
}
