import type { Courier, CourierWrite } from "@/types/api/admin/delivery";
import type { CourierFormValues } from "@/types/forms/admin-delivery";

export const toCourierForm = (courier?: Courier): CourierFormValues => ({
  name: courier?.name ?? "",
  phone: courier?.phone ?? "",
  trackingLink: courier?.trackingLink ?? "",
  inside: courier?.fees.inside_dhaka ?? null,
  outside: courier?.fees.outside_dhaka ?? null,
  active: courier?.active ?? true,
});

// Checked values → the body (both fees are set by then).
export const toCourierWrite = ({
  inside,
  outside,
  ...values
}: CourierFormValues): CourierWrite => ({
  ...values,
  fees: { inside_dhaka: inside ?? 0, outside_dhaka: outside ?? 0 },
});
