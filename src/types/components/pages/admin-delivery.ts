import type { ReactNode } from "react";
import type { ListTools } from "@/types/admin/list-tools";

import type {
  Courier,
  Parcel,
  ParcelList,
  ParcelQuery,
  Unfinished,
  UnfinishedList,
  UnfinishedQuery,
} from "@/types/api/admin/delivery";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { AdminMessages } from "@/types/forms/admin";
import type { DeliveryText } from "@/types/forms/admin-delivery";

export type DeliveryFrameProps = {
  value: "couriers" | "parcels";
  children: ReactNode;
};

/** Without a courier: a new one. */
export type CourierFormProps = {
  courier?: Courier;
  t: DeliveryText;
  ui: AdminUiText;
};

export type CourierStatusProps = Pick<Courier, "active"> & { t: DeliveryText };

export type CouriersTableProps = {
  rows: Courier[];
  tools: ListTools | null;
  canEdit: boolean;
  admin: AdminMessages;
  t: DeliveryText;
};

export type ParcelsTableProps = {
  list: ParcelList;
  tools: ListTools | null;
  query: ParcelQuery;
  admin: AdminMessages;
  t: DeliveryText;
};

export type ParcelRowProps = { row: Parcel; t: DeliveryText };

export type UnfinishedTableProps = {
  list: UnfinishedList;
  query: UnfinishedQuery;
  canOrder: boolean;
  canSave: boolean;
  admin: AdminMessages;
  t: DeliveryText;
};

export type UnfinishedRowProps = Omit<
  UnfinishedTableProps,
  "list" | "query"
> & {
  row: Unfinished;
};

export type UnfinishedItemsProps = Pick<Unfinished, "lines">;
export type UnfinishedStatusProps = { row: Unfinished; t: DeliveryText };

export type UnfinishedResultProps = {
  row: Pick<Unfinished, "id" | "version" | "address">;
  t: DeliveryText;
  ui: AdminUiText;
};
