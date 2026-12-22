import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type { OrderMove } from "@/types/api/admin/orders";
import type { AppError } from "@/types/api/result";
import type { AddressFormValues } from "@/types/forms/checkout";
import type {
  CancelFormValues,
  NoteFormValues,
  ShipFormValues,
} from "@/types/forms/admin-order";
import type { AddressFormApi } from "@/types/hooks/checkout";
import type { BulkSelectionState } from "@/types/hooks/admin-list";
import type { BulkNotice } from "@/types/hooks/admin-products";
import type { DeliveryStep } from "@/types/orders/status";

export type OrdersTableState = {
  selection: BulkSelectionState;
  notice: BulkNotice | null;
  settle: {
    allowed: boolean;
    open: boolean;
    pending: boolean;
    ask: () => void;
    cancel: () => void;
    confirm: () => void;
  };
};

type SaveResult = { ok: true } | { ok: false; error: AppError };

// useOrderSave: one change of one order, then the page shows the order as it is now.
export type OrderSaveState = {
  pending: boolean;
  error: string | null;
  save: (work: () => Promise<SaveResult>, done?: () => void) => void;
};

/** A move without the version, which useOrderActions adds. */
export type OrderStep = OrderMove extends infer M
  ? M extends OrderMove
    ? Omit<M, "version">
    : never
  : never;

export type OrderActionsState = Omit<OrderSaveState, "save"> & {
  /** The steps this role may take now. */
  steps: DeliveryStep[];
  /** The step whose dialog is open. */
  dialog: DeliveryStep | null;
  /** A dialog was opened at least once: load them. */
  asked: boolean;
  choose: (to: DeliveryStep) => void;
  close: () => void;
  move: (step: OrderStep) => void;
};

export type ShipFormApi = {
  form: UseFormReturn<ShipFormValues>;
  onSubmit: SubmitHandler<ShipFormValues>;
};

export type CancelFormApi = {
  form: UseFormReturn<CancelFormValues>;
  onSubmit: SubmitHandler<CancelFormValues>;
};

export type NoteFormApi = Omit<OrderSaveState, "save"> & {
  form: UseFormReturn<NoteFormValues>;
  onSubmit: SubmitHandler<NoteFormValues>;
};

export type OrderContactApi = Omit<OrderSaveState, "save"> & {
  editing: boolean;
  edit: () => void;
  cancel: () => void;
  form: UseFormReturn<AddressFormValues>;
  districts: AddressFormApi["districts"];
  onSubmit: SubmitHandler<AddressFormValues>;
};
