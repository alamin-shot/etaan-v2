import { RepeatingView } from "@/components/pages/admin-repeating";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("repeatingTitle");

// Repeating expenses (plan 26 D): dynamic per request.
export default function AdminRepeatingExpensesPage() {
  return <RepeatingView />;
}
