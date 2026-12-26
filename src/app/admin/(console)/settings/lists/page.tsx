import { ListsData, SettingsView } from "@/components/pages/admin-settings";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("listsTitle");

// The shop's own lists (plan 26 C): dynamic per request.
export default function AdminListsPage({
  searchParams,
}: PageProps<"/admin/settings/lists">) {
  return (
    <SettingsView section="lists">
      <ListsData searchParams={searchParams} />
    </SettingsView>
  );
}
