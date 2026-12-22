"use client";

import { ChannelTabs } from "./ChannelTabs";
import { Form, FormAlert } from "@/components/shared/form";
import { TermsNotice } from "@/components/shared/terms-notice";
import { Button } from "@/components/ui/button";
import type { ContactStepProps } from "@/types/components/pages/login";

// Step 1 (D-240): choose SMS or email, enter it, "Send code"; the terms line sits under the button.
export function ContactStep({
  t,
  form,
  channel,
  onChannelChange,
  onSendCode,
}: ContactStepProps) {
  const { isSubmitting, errors } = form.formState;
  return (
    <Form form={form} onSubmit={onSendCode} className="flex flex-col gap-4">
      <ChannelTabs t={t} value={channel} onChange={onChannelChange} />
      {errors.root?.message && (
        <FormAlert tone="error">{errors.root.message}</FormAlert>
      )}
      <Button
        type="submit"
        fullWidth
        loading={isSubmitting}
        loadingLabel={t.sending}
      >
        {t.sendCode}
      </Button>
      <TermsNotice
        text={t.termsNotice}
        terms={t.termsLink}
        privacy={t.privacyLink}
      />
    </Form>
  );
}
