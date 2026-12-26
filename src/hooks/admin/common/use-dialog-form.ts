"use client";

import { useForm } from "react-hook-form";
import type { FieldValues } from "react-hook-form";

import { UNDO_SECONDS } from "@/constants/admin/items";
import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { useUiStore } from "@/hooks/store/use-ui-store";
import { isSaveNext } from "@/lib/dom/is-save-next";
import { selectPushToast } from "@/store/ui/ui-selectors";
import type {
  DialogFormInput,
  DialogFormState,
} from "@/types/hooks/admin-dialog";

// A short form in a dialog: it starts fresh each time it opens, saves once per try, and closes when
// the page shows the new state.
export function useDialogForm<V extends FieldValues, M>(
  input: DialogFormInput<V, M>,
): DialogFormState<V> {
  const { problems, ui, onDone } = input;
  const dialog = useDisclosure();
  const pushToast = useUiStore(selectPushToast);
  const action = useAdminAction({ problems, ui });
  const form = useForm<V>({
    resolver: useLazyZodResolver(input.loadSchema, input.messages),
    defaultValues: input.values,
  });
  return {
    dialog,
    action,
    form,
    open: () => {
      form.reset(input.values);
      action.clear();
      dialog.onOpen();
    },
    onSubmit: (values, event) =>
      action.run(
        (key) => input.save(values, key),
        () => {
          if (isSaveNext(event)) {
            form.reset(input.values);
            pushToast(ui.editor.savedNext, { seconds: UNDO_SECONDS });
          } else dialog.onClose();
          onDone?.();
        },
      ),
  };
}
