import type { ReactNode } from "react";

import type {
  AdminSettings,
  InvoiceSettings,
} from "@/types/api/admin/settings";
import type { PhotosText } from "@/types/components/shared/admin-media";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { BillingText } from "@/types/forms/admin-billing";
import type { SettingsText } from "@/types/forms/admin-settings";

export type SettingsSection =
  "store" | "delivery" | "invoice" | "lists" | "messages";

export type SettingsTab = {
  id: SettingsSection;
  label: string;
  href: `/admin/settings${"" | `/${Exclude<SettingsSection, "store">}`}`;
};

export type SettingsViewProps = {
  section: SettingsSection;
  /** The part itself, when it needs more than its name. */
  children?: ReactNode;
};
export type SettingsDataProps = {
  section: Extract<SettingsSection, "store" | "delivery">;
};

type SettingsFormProps = { canSave: boolean; t: SettingsText; ui: AdminUiText };

export type StoreFormProps = SettingsFormProps & {
  store: AdminSettings["store"];
  /** null: the backend doesn't have the logo and the icon yet. */
  brand: { photos: PhotosText; withBanners: boolean } | null;
};

export type BrandFieldsProps = {
  brand: NonNullable<StoreFormProps["brand"]>;
  t: SettingsText["brand"];
};

export type DeliveryFormProps = SettingsFormProps & {
  delivery: AdminSettings["delivery"];
};

export type InvoiceFormProps = {
  invoice: InvoiceSettings;
  canSave: boolean;
  t: BillingText;
  ui: AdminUiText;
};

export type ZoneFieldsProps = {
  index: number;
  id: AdminSettings["delivery"]["zones"][number]["id"];
  t: SettingsText["delivery"];
};
