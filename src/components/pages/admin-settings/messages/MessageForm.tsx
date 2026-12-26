"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { TextareaField, TextField } from "@/components/shared/form";
import { MESSAGE_LIMITS } from "@/constants/admin/messages";
import { useMessageForm } from "@/hooks/admin/work/use-message-form";
import { FIELD_LIST } from "@/lib/admin/messages/message-fields";
import { fill } from "@/lib/text/fill";
import type { MessageFormProps } from "@/types/admin/messages";

export function MessageForm(props: MessageFormProps) {
  const { message, t, ui } = props;
  const name = message?.name;
  return (
    <DialogForm
      state={useMessageForm(props)}
      label={message ? t.edit : t.add}
      labelNamed={name ? fill(t.editNamed, { name }) : undefined}
      variant={message ? "outline" : "primary"}
      title={message ? t.editTitle : t.addTitle}
      submit={t.save}
      again={!message}
      ui={ui}
    >
      <TextField
        name="name"
        label={t.name}
        hint={t.nameHint}
        autoComplete="off"
        maxLength={MESSAGE_LIMITS.name}
        required
      />
      <TextareaField
        name="text"
        label={t.text}
        hint={fill(t.textHint, { fields: FIELD_LIST })}
        rows={6}
        maxLength={MESSAGE_LIMITS.text}
        required
      />
    </DialogForm>
  );
}
