"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { toBdPhone } from "@/lib/auth/to-bd-phone";
import { loadTrackSchema } from "@/lib/orders/schema-loaders";
import type { OrderTracking } from "@/types/api/orders";
import type { OrderMessages } from "@/types/components/features/orders";
import type { TrackFormValues } from "@/types/forms/orders";
import type { TrackOrderApi } from "@/types/hooks/orders";

const service = () => import("@/services/orders/track-order");

// Tracking without an account (L9). The number and phone stay in memory: never in the URL.
export function useTrackOrder(t: OrderMessages): TrackOrderApi {
  const resolver = useLazyZodResolver(loadTrackSchema, t);
  const form = useForm<TrackFormValues>({
    resolver,
    defaultValues: { orderNumber: "", phone: "" },
  });
  const [order, setOrder] = useState<OrderTracking | null>(null);
  return {
    form,
    order,
    onSubmit: async (values) => {
      const phone = toBdPhone(values.phone);
      if (!phone) return;
      const { orderNumber } = values;
      const result = await (await service()).trackOrder({ orderNumber, phone });
      if (result.ok) return setOrder(result.data);
      const { code } = result.error;
      const message =
        code === "NOT_FOUND"
          ? t.trackNotFound
          : code === "RATE_LIMITED"
            ? t.tooMany
            : t.failed;
      form.setError("root", { message });
    },
    again: () => {
      setOrder(null);
      form.reset();
    },
  };
}
