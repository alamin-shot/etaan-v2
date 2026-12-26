"use client";

import { SelectWithAdd } from "@/components/shared/admin/quick-add/SelectWithAdd";
import { Form, TextField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { ORDER_TEXT_LIMITS } from "@/constants/admin/orders";
import { useBulkShip } from "@/hooks/admin/orders/use-bulk-ship";
import { fill } from "@/lib/text/fill";
import type { BulkShipDialogProps } from "@/types/components/pages/admin-orders";

// One courier for all ticked orders, and the tracking number of each parcel.
export function BulkShipDialog(props: BulkShipDialogProps) {
  const { orders, couriers, addCourier, pending, onClose, t, ui } = props;
  const { form, onSubmit } = useBulkShip(props);
  return (
    <Modal
      open
      onClose={onClose}
      title={fill(t.bulk.shipTitle, { count: orders.length })}
      closeLabel={ui.confirm.cancel}
    >
      <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
        <SelectWithAdd
          name="courier"
          label={t.filters.courier}
          placeholder={t.errors.courier}
          options={couriers}
          add={addCourier}
        />
        {orders.map(({ id, number }, index) => (
          <TextField
            key={id}
            name={`parcels.${index}.trackingNumber`}
            label={fill(t.bulk.tracking, { number })}
            autoComplete="off"
            maxLength={ORDER_TEXT_LIMITS.tracking}
          />
        ))}
        <Button type="submit" loading={pending} loadingLabel={ui.editor.saving}>
          {t.bulk.shipped}
        </Button>
      </Form>
    </Modal>
  );
}
