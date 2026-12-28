import { toFormImage, toImage } from "@/lib/admin/content/form-image";
import type { StoreWrite } from "@/types/api/admin/settings";
import type { StoreFormValues } from "@/types/forms/admin-settings";

/** `withBrand`: the backend has the logo and the icon (plan 27). */
export const toStoreForm = (
  { name, phone, email, address, openingHours, social, ...brand }: StoreWrite,
  withBrand: boolean,
): StoreFormValues => ({
  name,
  phone,
  email,
  address,
  openingHours,
  social,
  ...(withBrand && {
    logo: brand.logo ? toFormImage(brand.logo) : null,
    icon: brand.icon ? toFormImage(brand.icon) : null,
  }),
});

// A picture is named by the shop's name; undefined stays undefined (nothing to save).
export const toStoreWrite = (
  { logo, icon, ...values }: StoreFormValues,
  version: number,
): StoreWrite => ({
  ...values,
  version,
  logo: logo && toImage({ ...logo, alt: values.name }),
  icon: icon && toImage({ ...icon, alt: values.name }),
});
