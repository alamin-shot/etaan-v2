"use client";

import { ProblemNote } from "@/components/pages/checkout/sections/ProblemNote";
import { TermsNotice } from "@/components/shared/terms-notice";
import { Button } from "@/components/ui/button";
import { usePlaceOrder } from "@/hooks/checkout/use-place-order";
import type { ReviewActionsProps } from "@/types/components/pages/checkout";

// "Place order": the client leaf of screen 3, with the terms line above it (D-282 Q7).
export function ReviewActions({ checkoutId, t, links }: ReviewActionsProps) {
  const { placing, unsure, problem, place } = usePlaceOrder(checkoutId, t);
  return (
    <div className="flex flex-col gap-4">
      <ProblemNote problem={problem} openBag={t.openBag} />
      <TermsNotice text={t.termsNotice} {...links} />
      <Button
        size="lg"
        fullWidth
        loading={placing}
        loadingLabel={t.placing}
        onClick={place}
      >
        {unsure ? t.checkAgain : t.placeOrder}
      </Button>
    </div>
  );
}
