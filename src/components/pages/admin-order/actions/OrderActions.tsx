"use client";

import { LazyOrderDialogs } from "./LazyOrderDialogs";
import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useOrderActions } from "@/hooks/admin/orders/use-order-actions";
import { nextDelivery } from "@/lib/orders/order-transitions";
import type { OrderActionsProps } from "@/types/components/pages/admin-order";

// The buttons for the allowed next steps (plan 22 §4.8); the first one is the usual way on.
export function OrderActions({ order, t }: OrderActionsProps) {
  const actions = useOrderActions({ order, t });
  const text = t.order.actions;
  const from = order.status.delivery;
  const done = nextDelivery(from).length === 0;
  return (
    <div className="flex flex-col gap-3 p-5">
      {actions.error ? (
        <FormAlert tone="error">{actions.error}</FormAlert>
      ) : null}
      {actions.steps.length ? (
        <div className="flex flex-wrap gap-3">
          {actions.steps.map((to, index) => (
            <Button
              key={to}
              size="sm"
              variant={
                to === "cancelled" ? "ghost" : index ? "outline" : "primary"
              }
              disabled={actions.pending}
              onClick={() => actions.choose(to)}
            >
              {to === "shipped" && from === "delivery_failed"
                ? text.shipAgain
                : text[to]}
            </Button>
          ))}
        </div>
      ) : (
        <p className="text-sm text-fg-muted">
          {done ? text.none : text.notAllowed}
        </p>
      )}
      {actions.asked ? (
        <LazyOrderDialogs order={order} actions={actions} t={t} />
      ) : null}
    </div>
  );
}
