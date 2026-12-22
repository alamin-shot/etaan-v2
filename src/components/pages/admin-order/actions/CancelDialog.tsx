import { Form, FormAlert, TextField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { ORDER_TEXT_LIMITS } from "@/constants/admin/orders";
import { useCancelForm } from "@/hooks/admin/orders/use-cancel-form";
import { fill } from "@/lib/text/fill";
import type { OrderDialogsProps } from "@/types/components/pages/admin-order";

// Cancelling needs a reason (plan 22 §4.6).
export function CancelDialog({ order, actions, t }: OrderDialogsProps) {
  const text = t.order.cancel;
  const { form, onSubmit } = useCancelForm(actions.move, t.order.errors);
  return (
    <Modal
      open={actions.dialog === "cancelled"}
      onClose={actions.close}
      title={fill(text.title, { number: order.number })}
      closeLabel={t.confirm.cancel}
    >
      <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
        <p className="text-sm">{text.message}</p>
        <TextField
          name="reason"
          label={text.reason}
          hint={text.reasonHint}
          autoComplete="off"
          maxLength={ORDER_TEXT_LIMITS.reason}
        />
        {actions.error ? (
          <FormAlert tone="error">{actions.error}</FormAlert>
        ) : null}
        <Button
          type="submit"
          variant="danger"
          loading={actions.pending}
          loadingLabel={t.order.actions.saving}
        >
          {t.order.actions.cancelled}
        </Button>
      </Form>
    </Modal>
  );
}
