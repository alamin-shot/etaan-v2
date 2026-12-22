"use client";

import { CheckboxField, Form } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useConsentSettings } from "@/hooks/analytics/use-consent-settings";
import type { ConsentSettingsProps } from "@/types/components/shared/consent-banner";

// What each kind of cookie does, and the switch for statistics. Reachable from the footer at any
// time, so a yes can be taken back.
export function ConsentSettings({ open, t, onClose }: ConsentSettingsProps) {
  const { form, onSubmit } = useConsentSettings();
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t.settingsTitle}
      closeLabel={t.close}
    >
      <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-5">
        <div className="text-sm">
          <p className="font-semibold">{t.necessaryTitle}</p>
          <p className="text-fg-muted">{t.necessaryText}</p>
        </div>
        <div className="text-sm">
          <CheckboxField name="statistics" label={t.statistics} />
          <p className="text-fg-muted">{t.statisticsText}</p>
        </div>
        <Button type="submit">{t.save}</Button>
      </Form>
    </Modal>
  );
}
