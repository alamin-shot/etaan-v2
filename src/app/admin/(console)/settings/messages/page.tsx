import { MessagesData, SettingsView } from "@/components/pages/admin-settings";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("messagesTitle");

// Message templates (plan 26 E): dynamic per request.
export default function AdminMessagesPage() {
  return (
    <SettingsView section="messages">
      <MessagesData />
    </SettingsView>
  );
}
