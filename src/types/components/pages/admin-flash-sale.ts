import type { ListTools } from "@/types/admin/list-tools";
import type { FlashSale, FlashSaleList } from "@/types/api/admin/discounts";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { AdminMessages } from "@/types/forms/admin";
import type {
  DiscountsText,
  FlashSaleFormValues,
} from "@/types/forms/admin-discount";
import type { EditorProps } from "@/types/components/pages/admin-discount";

export type FlashSalesTableProps = {
  list: FlashSaleList;
  tools: ListTools | null;
  admin: AdminMessages;
  t: DiscountsText;
};

export type FlashSaleFormProps = EditorProps & {
  saved: FlashSale | null;
  initial: FlashSaleFormValues;
  picker: AdminMessages["picker"];
};

export type FlashItemsProps = {
  /** Products that are in another sale at this time. */
  taken: readonly string[];
  picker: AdminMessages["picker"];
  t: DiscountsText;
};

export type FlashItemRowProps = {
  item: FlashSaleFormValues["items"][number];
  index: number;
  taken: boolean;
  onRemove: () => void;
  t: DiscountsText;
};

export type PercentForAllProps = {
  list: {
    percent: string;
    setPercent: (text: string) => void;
    canApply: boolean;
    applyPercent: () => void;
  };
  t: DiscountsText;
};

export type FlashActionsProps = {
  saved: FlashSale;
  can: { edit: boolean; delete: boolean };
  t: DiscountsText;
  ui: AdminUiText;
};
