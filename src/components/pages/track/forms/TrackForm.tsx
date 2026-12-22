import {
  Form,
  FormAlert,
  PhoneField,
  TextField,
} from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import type { TrackFormProps } from "@/types/components/pages/track";

// Order number + phone (D-032).
export function TrackForm({ t, form, onSubmit }: TrackFormProps) {
  const { errors, isSubmitting } = form.formState;
  return (
    <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
      <p className="text-fg-muted">{t.trackIntro}</p>
      <TextField
        name="orderNumber"
        label={t.orderNumber}
        hint={t.trackNumberHint}
        autoComplete="off"
        maxLength={24}
      />
      <PhoneField name="phone" label={t.trackPhone} prefix="+880" />
      {errors.root?.message ? (
        <FormAlert tone="error">{errors.root.message}</FormAlert>
      ) : null}
      <Button
        type="submit"
        fullWidth
        loading={isSubmitting}
        loadingLabel={t.trackLooking}
      >
        {t.trackAction}
      </Button>
    </Form>
  );
}
