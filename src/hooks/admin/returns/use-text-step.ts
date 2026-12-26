"use client";

import { RETURN_LIMITS } from "@/constants/admin/returns";
import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useTextForm } from "@/hooks/admin/common/use-text-form";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { TextStepInput } from "@/types/hooks/admin-returns";
import type { TextFormValues } from "@/types/forms/admin-text";

// A step that needs one line of text: why it is cancelled or rejected, or the payment's reference.
export function useTextStep({ work, t, ui }: TextStepInput) {
  const dialog = useDisclosure();
  const action = useAdminAction({ problems: t.problems, ui });
  const form = useTextForm({ max: RETURN_LIMITS.text, message: t.errors.text });
  return {
    dialog,
    action,
    form,
    onSubmit: ({ text }: TextFormValues) =>
      action.run((key) => work(text, key), dialog.onClose),
  };
}
