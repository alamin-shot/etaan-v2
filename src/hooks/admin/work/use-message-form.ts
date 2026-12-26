"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadMessageFormSchema } from "@/lib/admin/form-loaders/work";
import type {
  MessageFormProps,
  MessageFormValues,
} from "@/types/admin/messages";

const service = () => import("@/services/admin/messages");

// Adds or changes one template.
export function useMessageForm({ message, t, ui }: MessageFormProps) {
  const values: MessageFormValues = {
    name: message?.name ?? "",
    text: message?.text ?? "",
  };
  return useDialogForm({
    loadSchema: loadMessageFormSchema,
    messages: t.errors,
    values,
    problems: t.problems,
    ui,
    save: async (body, key) => {
      const { addMessage, updateMessage } = await service();
      return message
        ? updateMessage(message.id, { ...body, version: message.version })
        : addMessage(body, key);
    },
  });
}
