import type { ListTools } from "@/types/admin/list-tools";
import type {
  Customer,
  CustomerList,
  CustomerQuery,
  CustomerRow,
} from "@/types/api/admin/customers";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { PanelText } from "@/types/components/shared/admin-side-panel";
import type { AdminMessages } from "@/types/forms/admin";
import type { Messages } from "@/types/i18n/messages";
import type { RawSearchParams } from "@/types/params/listing";

export type AdminCustomersText = Messages["adminCustomers"];

export type CustomersViewProps = { searchParams: Promise<RawSearchParams> };

export type CustomerViewProps = { params: Promise<{ id: string }> };

export type CustomersTableProps = {
  peek: PanelText;
  list: CustomerList;
  tools: ListTools | null;
  query: CustomerQuery;
  admin: AdminMessages;
  t: AdminCustomersText;
};

export type CustomerNameProps = { row: CustomerRow; t: AdminCustomersText };

export type CustomerMarksProps = {
  row: Pick<CustomerRow, "blocked" | "group" | "tags">;
  t: AdminCustomersText;
};

export type CustomerFieldsProps = {
  /** Adding one: the number is typed too. */
  withPhone?: boolean;
  t: AdminCustomersText;
};

export type CustomerNewFormProps = { t: AdminCustomersText; ui: AdminUiText };

export type CustomerEditProps = CustomerNewFormProps & {
  customer: Pick<Customer, "id" | "version" | "name" | "email" | "tags">;
};

export type CustomerCardProps = CustomerNameProps & { admin: AdminMessages };

export type CustomerSectionProps = {
  customer: Customer;
  admin: AdminMessages;
  t: AdminCustomersText;
};

export type CustomerActionProps = {
  customer: Pick<Customer, "id" | "version" | "phone">;
  t: AdminCustomersText;
  ui: AdminUiText;
};

export type CustomerBlockProps = CustomerActionProps & {
  blocked: boolean;
  reason: string | null;
  canBlock: boolean;
};

export type CustomerNotesProps = CustomerActionProps & {
  notes: Customer["notes"];
  canAdd: boolean;
};

/** The warning on an order whose customer refused parcels or is blocked. */
export type CustomerWarningProps = {
  customer: { id: string; refused: number; blocked: boolean };
  canOpen: boolean;
};
