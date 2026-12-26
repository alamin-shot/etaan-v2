import { ExpensesView } from "@/components/pages/admin-expenses";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("expensesTitle");

// Expenses (plan 25 N): dynamic per request.
export default function AdminExpensesPage({
  searchParams,
}: PageProps<"/admin/expenses">) {
  return <ExpensesView searchParams={searchParams} />;
}
