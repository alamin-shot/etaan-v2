import { DownloadLink } from "@/components/shared/admin";
import { NewButton } from "@/components/shared/admin/NewButton";
import { customerExportHref } from "@/lib/admin/customers/customers-href";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { requireStaff } from "@/lib/admin/require-staff";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { customerExportQuerySchema } from "@/validations/api/admin/customer-export-schema";
import type { CustomersViewProps } from "@/types/components/pages/admin-customer";

// "Export CSV" of what the filters show (the owner only), and "Add customer".
export async function CustomersActions({ searchParams }: CustomersViewProps) {
  const [staff, t, params] = await Promise.all([
    requireStaff("/admin/customers"),
    getDictionary("adminCustomers"),
    searchParams,
  ]);
  const query = parseListParams(customerExportQuerySchema, params);
  return (
    <>
      {staff.permissions.includes("customers.export") ? (
        <DownloadLink href={customerExportHref(query)}>{t.export}</DownloadLink>
      ) : null}
      <NewButton
        href="/admin/customers/new"
        label={t.new}
        permission="customers.create"
      />
    </>
  );
}
