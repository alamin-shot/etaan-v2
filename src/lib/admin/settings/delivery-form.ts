import type { DeliveryWrite } from "@/types/api/admin/settings";
import type { DeliveryFormValues } from "@/types/forms/admin-settings";

export const toDeliveryForm = (saved: DeliveryWrite): DeliveryFormValues => ({
  zones: saved.zones.map(({ id, name, fee, etaDays }) => ({
    id,
    name,
    fee,
    min: String(etaDays.min),
    max: String(etaDays.max),
  })),
  freeShippingThreshold: saved.freeShippingThreshold,
  codMaxAmount: saved.codMaxAmount,
});

// Checked values → the body (the amounts are set by then).
export const toDeliveryWrite = (
  values: DeliveryFormValues,
  version: number,
): DeliveryWrite => ({
  zones: values.zones.map(({ id, name, fee, min, max }) => ({
    id,
    name,
    fee: fee ?? 0,
    etaDays: { min: Number(min), max: Number(max) },
  })),
  freeShippingThreshold: values.freeShippingThreshold ?? 0,
  codMaxAmount: values.codMaxAmount ?? 0,
  version,
});
