import { Form, FormAlert, TextField } from "@/components/shared/form";
import { SelectWithAdd } from "@/components/shared/admin/quick-add/SelectWithAdd";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { ORDER_TEXT_LIMITS } from "@/constants/admin/orders";
import { useShipForm } from "@/hooks/admin/orders/use-ship-form";
import { fill } from "@/lib/text/fill";
import type { OrderDialogsProps } from "@/types/components/pages/admin-order";

// Who carries the parcel; the customer sees all three on the order page.
export function ShipDialog(props: OrderDialogsProps) {
  const { order, couriers, addCourier, actions, t } = props;
  const text = t.order.ship;
  const { form, onSubmit } = useShipForm(actions.move, t.order.errors);
  return (
    <Modal
      open={actions.dialog === "shipped"}
      onClose={actions.close}
      title={fill(text.title, { number: order.number })}
      closeLabel={t.confirm.cancel}
    >
      <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
        <SelectWithAdd
          name="courier"
          label={text.courier}
          placeholder={text.courierPlaceholder}
          options={couriers}
          add={addCourier}
        />
        <TextField
          name="trackingNumber"
          label={text.tracking}
          autoComplete="off"
          maxLength={ORDER_TEXT_LIMITS.tracking}
        />
        <TextField
          name="url"
          type="url"
          label={text.url}
          hint={text.urlHint}
          autoComplete="off"
          maxLength={ORDER_TEXT_LIMITS.url}
        />
        {actions.error ? (
          <FormAlert tone="error">{actions.error}</FormAlert>
        ) : null}
        <Button
          type="submit"
          loading={actions.pending}
          loadingLabel={t.order.actions.saving}
        >
          {t.order.actions.shipped}
        </Button>
      </Form>
    </Modal>
  );
}
