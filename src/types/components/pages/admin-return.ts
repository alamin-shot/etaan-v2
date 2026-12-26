import type { ListTools } from "@/types/admin/list-tools";
import type {
  AdminReturn,
  ReturnList,
  ReturnQuery,
  ReturnRow,
} from "@/types/api/admin/returns";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { AdminMessages } from "@/types/forms/admin";
import type { ReturnsText } from "@/types/forms/admin-return";
import type { ReturnStep } from "@/types/admin/returns";
import type { ButtonVariant } from "@/types/components/ui/button";
import type { TextStepInput } from "@/types/hooks/admin-returns";
import type { RawSearchParams } from "@/types/params/listing";

export type ReturnsViewProps = { searchParams: Promise<RawSearchParams> };
export type ReturnViewProps = { params: Promise<{ id: string }> };

export type ReturnsTableProps = {
  list: ReturnList;
  tools: ListTools | null;
  query: ReturnQuery;
  admin: AdminMessages;
  t: ReturnsText;
};

export type ReturnStatusProps = {
  status: ReturnRow["status"];
  t: ReturnsText;
};

export type ReturnCardProps = {
  row: ReturnRow;
  admin: AdminMessages;
  t: ReturnsText;
};

export type ReturnSectionProps = {
  item: AdminReturn;
  admin: AdminMessages;
  t: ReturnsText;
};

export type ReturnStepsProps = Omit<ReturnActionsProps, "item"> & {
  item: AdminReturn;
  permissions: readonly string[];
};

export type ReturnActionProps = ReturnActionsProps & { step: ReturnStep };

export type TextStepProps = Pick<ReturnActionsProps, "t" | "ui"> & {
  label: string;
  title: string;
  field: string;
  variant?: ButtonVariant;
  danger?: boolean;
  work: TextStepInput["work"];
};

export type ReturnActionsProps = {
  item: Pick<
    AdminReturn,
    | "id"
    | "number"
    | "version"
    | "status"
    | "kind"
    | "refund"
    | "refundable"
    | "lines"
    | "customer"
  >;
  t: ReturnsText;
  ui: AdminUiText;
};
