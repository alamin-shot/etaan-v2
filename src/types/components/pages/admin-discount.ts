import type { ReactNode } from "react";
import type { ListTools } from "@/types/admin/list-tools";
import type {
  Discount,
  DiscountList,
  DiscountQuery,
} from "@/types/api/admin/discounts";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { CalendarLabels } from "@/types/components/ui/calendar";
import type { AdminMessages } from "@/types/forms/admin";
import type {
  DiscountFormValues,
  DiscountsText,
} from "@/types/forms/admin-discount";
import type { RawSearchParams } from "@/types/params/listing";

export type DiscountsViewProps = { searchParams: Promise<RawSearchParams> };
/** Without `params`: a new one. */
export type DiscountEditorViewProps = { params?: Promise<{ id: string }> };

export type DiscountsFrameProps = {
  value: "codes" | "sales";
  actions: ReactNode;
  children: ReactNode;
};

export type DiscountsTableProps = {
  list: DiscountList;
  query: DiscountQuery;
  tools: ListTools | null;
  admin: AdminMessages;
  t: DiscountsText;
};

export type DiscountCellProps = { row: Discount; t: DiscountsText };

export type DiscountStatusProps = {
  status: Discount["status"];
  label: string;
};

export type EditorProps = {
  canSave: boolean;
  calendar: CalendarLabels;
  t: DiscountsText;
  ui: AdminUiText;
};

export type DiscountFormProps = EditorProps & {
  saved: Discount | null;
  initial: DiscountFormValues;
};

export type DiscountFieldsProps = Pick<EditorProps, "t" | "calendar"> & {
  locked?: boolean;
};

export type DiscountUsageProps = {
  saved: Discount;
  canDelete: boolean;
  t: DiscountsText;
  ui: AdminUiText;
};

export type DeleteDiscountProps = {
  id: string;
  code: string;
  t: DiscountsText;
  ui: AdminUiText;
};
