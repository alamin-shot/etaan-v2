import type { CheckoutMessages } from "@/types/forms/checkout";
import type { AddressFormApi } from "@/types/hooks/checkout";

export type AddressTextProps = { t: CheckoutMessages };

export type RegionFieldsProps = AddressTextProps & {
  districts: AddressFormApi["districts"];
};

export type AddressFieldsProps = RegionFieldsProps;
