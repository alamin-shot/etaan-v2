"use client";

import { TextDialog } from "@/components/shared/admin/editor/TextDialog";
import { BILLING_LIMITS } from "@/constants/admin/billing";
import type { ExplainPayoutProps } from "@/types/components/pages/admin-billing";

const service = () => import("@/services/admin/billing");

// Why the courier paid too little or too much.
export function ExplainPayout({ id, version, t, ui }: ExplainPayoutProps) {
  const p = t.payouts;
  return (
    <TextDialog
      label={p.explain}
      title={p.explain}
      submit={p.explainSave}
      field={p.explainText}
      max={BILLING_LIMITS.reason}
      required={t.errors.reason}
      problems={t.problems}
      work={async (reason) =>
        (await service()).explainPayout(id, { reason, version })
      }
      ui={ui}
    />
  );
}
