"use client";

import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadBulkShipSchema } from "@/lib/admin/form-loaders/order-desk";
import type { BulkShipDialogProps } from "@/types/components/pages/admin-orders";
import type { BulkShipValues } from "@/types/forms/admin-order-desk";

// Courier and tracking numbers of several parcels.
export function useBulkShip({ orders, onShip, t }: BulkShipDialogProps) {
  const form = useForm<BulkShipValues>({
    resolver: useLazyZodResolver(loadBulkShipSchema, t.errors),
    defaultValues: {
      courier: "",
      parcels: orders.map(({ id }) => ({ id, trackingNumber: "" })),
    },
  });
  const onSubmit: SubmitHandler<BulkShipValues> = (values) =>
    onShip({ to: "shipped", ...values });
  return { form, onSubmit };
}
