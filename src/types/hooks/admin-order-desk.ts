import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type {
  OrderQuote,
  OrderQuoteRequest,
  PhoneLookup,
} from "@/types/api/admin/order-desk";
import type { SkuChoice } from "@/types/components/shared/admin-product";
import type { SavedViewLink } from "@/types/components/shared/admin-workspace";
import type { ShortNameValues } from "@/types/forms/admin-list-tools";
import type { SelectOption } from "@/types/components/ui/menu";
import type {
  OrderItemLine,
  OrderItemsValues,
  OrderNewValues,
} from "@/types/forms/admin-order-desk";
import type {
  AdminActionState,
  AdminEditorState,
} from "@/types/hooks/admin-editor";

export type QuoteInput = Pick<
  OrderItemsValues,
  "lines" | "kind" | "percent" | "amount"
> & { districtCode?: string; orderId?: string };

/** One question for a total; `round` changes when the same items are asked for again. */
export type QuoteAsk = { body: OrderQuoteRequest | null; round: string };
export type QuoteAnswer = { asked: QuoteAsk; quote: OrderQuote | null };

/** The total of the items in the form, worked out by the backend. */
export type OrderQuoteState = {
  quote: OrderQuote | null;
  status: "empty" | "busy" | "ready" | "failed";
  retry: () => void;
};

export type OrderItemsState = OrderQuoteState & {
  lines: OrderItemLine[];
  kind: OrderItemsValues["kind"];
  /** "Add at least one item", or that the total isn't there yet. */
  error?: string;
  add: (choice: SkuChoice) => void;
  setQty: (skuId: string, qty: number) => void;
  remove: (skuId: string) => void;
};

export type OrderNewState = {
  editor: AdminEditorState<OrderNewValues>;
  districts: SelectOption[];
  draft: { found: boolean; restore: () => void; forget: () => void };
};

export type CustomerLookupState = {
  customer: PhoneLookup;
  useAddress: (() => void) | null;
};

export type OrderEditState = {
  form: UseFormReturn<OrderItemsValues>;
  action: AdminActionState;
  onSubmit: SubmitHandler<OrderItemsValues>;
};

export type SavedViewsState = {
  views: SavedViewLink[];
  remove: (name: string) => void;
  /** Only a view with a filter is worth saving. */
  canSave: boolean;
  form: UseFormReturn<ShortNameValues>;
  onSubmit: SubmitHandler<ShortNameValues>;
  dialog: { open: boolean; onOpen: () => void; onClose: () => void };
};
