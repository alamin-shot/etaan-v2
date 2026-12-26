import type { Supplier } from "@/types/api/admin/purchasing";
import type { SupplierFormValues } from "@/types/forms/admin-purchasing";

export const EMPTY_SUPPLIER: SupplierFormValues = {
  name: "",
  phone: "",
  email: "",
  address: "",
  note: "",
  active: true,
};

export const toSupplierForm = ({
  name,
  phone,
  email,
  address,
  note,
  active,
}: Supplier): SupplierFormValues => ({
  name,
  phone,
  email,
  address,
  note,
  active,
});
