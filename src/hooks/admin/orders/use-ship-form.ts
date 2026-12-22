"use client";

import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadShipSchema } from "@/lib/admin/schema-loaders";
import type { AdminOrderText } from "@/types/components/pages/admin-order";
import type { ShipFormValues } from "@/types/forms/admin-order";
import type {
  OrderActionsState,
  ShipFormApi,
} from "@/types/hooks/admin-orders";

// Courier, tracking number and link for "Ship order" and "Send again".
export function useShipForm(
  move: OrderActionsState["move"],
  t: AdminOrderText["errors"],
): ShipFormApi {
  const resolver = useLazyZodResolver(loadShipSchema, t);
  const form = useForm<ShipFormValues>({
    resolver,
    defaultValues: { courier: "", trackingNumber: "", url: "" },
  });
  return {
    form,
    onSubmit: ({ courier, trackingNumber, url }) => {
      if (!courier) return;
      move({
        to: "shipped",
        courier: { courier, trackingNumber, url: url || null },
      });
    },
  };
}
