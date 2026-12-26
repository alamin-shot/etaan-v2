"use client";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadInvoiceSettingsSchema } from "@/lib/admin/form-loaders/billing";
import type { InvoiceSettings } from "@/types/api/admin/settings";
import type { InvoiceFormProps } from "@/types/components/pages/admin-settings";
import type { InvoiceSettingsValues } from "@/types/forms/admin-billing";

const service = () => import("@/services/admin/settings");
const toForm = ({
  bin,
  vatPercent,
}: InvoiceSettings): InvoiceSettingsValues => ({
  bin,
  vatPercent: vatPercent === null ? "" : String(vatPercent),
});

// The answer holds all settings; this form follows its own part.
export function useInvoiceForm({ invoice, t, ui }: InvoiceFormProps) {
  return useAdminEditor({
    initial: toForm(invoice),
    version: invoice.version,
    loadSchema: loadInvoiceSettingsSchema,
    messages: t.errors,
    save: async ({ bin, vatPercent }, { version }) => {
      const percent = vatPercent === "" ? null : Number(vatPercent);
      const body = { bin, vatPercent: percent, version };
      const result = await (await service()).saveInvoiceSettings(body);
      return result.ok
        ? { ...result, data: result.data.invoice ?? body }
        : result;
    },
    toForm,
    problems: t.problems,
    ui,
  });
}
