"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import { useDebouncedCallback } from "@/hooks/common/use-debounced-callback";
import { quoteRequest } from "@/lib/admin/orders/order-items";
import type { OrderNewValues } from "@/types/forms/admin-order-desk";
import type {
  OrderQuoteState,
  QuoteAnswer,
  QuoteAsk,
} from "@/types/hooks/admin-order-desk";

const DELAY_MS = 400;
const service = () => import("@/services/admin/order-desk");

// Every change of items, discount or district asks the backend for the total (§18.2: never worked
// out here). The form can't be sent while the total is on its way; each try to save asks again, so a
// price that changed shows at once.
export function useOrderQuote(orderId?: string): OrderQuoteState {
  const { control, setValue, formState } = useFormContext<OrderNewValues>();
  const [lines, kind, percent, amount, districtCode] = useWatch({
    control,
    name: ["lines", "kind", "percent", "amount", "districtCode"],
  });
  const { submitCount } = formState;
  const [tries, setTries] = useState(0);
  const [answer, setAnswer] = useState<QuoteAnswer | null>(null);
  const ask: QuoteAsk = useMemo(
    () => ({
      body: quoteRequest({
        lines,
        kind,
        percent,
        amount,
        districtCode,
        orderId,
      }),
      round: `${submitCount}-${tries}`,
    }),
    [lines, kind, percent, amount, districtCode, orderId, submitCount, tries],
  );
  const latest = useRef(ask);
  const run = useDebouncedCallback(async (asked: QuoteAsk) => {
    if (!asked.body) return;
    const result = await (await service()).quoteOrder(asked.body);
    if (asked !== latest.current) return;
    setAnswer({ asked, quote: result.ok ? result.data : null });
    if (result.ok) setValue("total", result.data.pricing.total.amount);
  }, DELAY_MS);
  useEffect(() => {
    latest.current = ask;
    setValue("total", null);
    run(ask);
  }, [ask, run, setValue]);
  const settled = answer?.asked === ask;
  const known = answer?.quote ?? null;
  return {
    quote: ask.body ? known : null,
    status: !ask.body
      ? "empty"
      : !settled
        ? "busy"
        : known
          ? "ready"
          : "failed",
    retry: () => setTries(tries + 1),
  };
}
