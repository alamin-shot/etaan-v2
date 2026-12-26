"use client";

import { OrderItemsFields } from "@/components/shared/admin/order-form";
import { Form, FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { useOrderEdit } from "@/hooks/admin/order-desk/use-order-edit";
import { fill } from "@/lib/text/fill";
import type { OrderEditDrawerProps } from "@/types/components/pages/admin-order-desk";

// The items of an order that isn't packed yet, with the new total before saving.
export function OrderEditDrawer(props: OrderEditDrawerProps) {
  const { order, open, onClose, t, ui, colours, picker, tOrders } = props;
  const { form, action, onSubmit } = useOrderEdit(props);
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={fill(t.items.editTitle, { number: order.number })}
      closeLabel={ui.confirm.cancel}
      className="md:max-w-xl"
    >
      <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-6">
        <p className="text-sm text-fg-muted">{t.items.editHint}</p>
        <OrderItemsFields
          orderId={order.id}
          colours={colours}
          picker={picker}
          t={t}
          tOrders={tOrders}
        />
        {action.error ? (
          <FormAlert tone="error">{action.error}</FormAlert>
        ) : null}
        <Button
          type="submit"
          loading={action.pending}
          loadingLabel={ui.editor.saving}
        >
          {t.items.save}
        </Button>
      </Form>
    </Drawer>
  );
}
