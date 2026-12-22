import { SeoPagesTable } from "./SeoPagesTable";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { adminPageSeoListSchema } from "@/validations/api/admin/page-seo-schemas";

// The pages with their search titles, loaded side by side with the permission check (D-275).
export async function SeoPagesData() {
  const [, t, list] = await Promise.all([
    requirePermission("seo.view", "/admin/seo"),
    getDictionary("admin"),
    staffData(
      { method: "GET", path: "/admin/seo/pages" },
      adminPageSeoListSchema,
    ),
  ]);
  if (!list.ok) throw new Error(`Page SEO failed: ${list.error.code}`);
  return <SeoPagesTable items={list.data.items} t={t.seo} />;
}
