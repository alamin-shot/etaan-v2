"use client";

import { QuickAddFields } from "./QuickAddFields";
import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { useQuickAdd } from "@/hooks/admin/common/use-quick-add";
import type { QuickAddProps } from "@/types/admin/quick-add";

// "New supplier": a short form in front of the one staff are filling in (plan 26 D).
export function QuickAdd(props: QuickAddProps) {
  const state = useQuickAdd(props);
  const { setup } = props;
  const { open, title } = setup.t.kinds[setup.kind];
  return (
    <DialogForm
      inForm
      state={state}
      label={open}
      variant="ghost"
      title={title}
      submit={setup.t.save}
      ui={setup.ui}
    >
      <QuickAddFields setup={setup} />
    </DialogForm>
  );
}
