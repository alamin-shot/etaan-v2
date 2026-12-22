import type { CheckoutMessages } from "@/types/forms/checkout";
import type { AddressFormApi } from "@/types/hooks/checkout";

export type AddressTextProps = { t: CheckoutMessages };

export type ContactFieldsProps = AddressTextProps & {
  /** Under the email field: for customers, not for staff correcting an order. */
  emailHint?: string;
};

export type RegionFieldsProps = AddressTextProps & {
  districts: AddressFormApi["districts"];
};

export type AddressFieldsProps = RegionFieldsProps & ContactFieldsProps;
