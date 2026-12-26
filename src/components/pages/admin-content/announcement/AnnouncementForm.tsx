"use client";

import {
  EditorForm,
  FieldCard,
  OrderedList,
} from "@/components/shared/admin/editor";
import { TextField } from "@/components/shared/form";
import { CONTENT_LIMITS } from "@/constants/admin/content";
import { useAnnouncementForm } from "@/hooks/admin/content/use-announcement-form";
import type { AnnouncementFormProps } from "@/types/components/pages/admin-content";

export function AnnouncementForm(props: AnnouncementFormProps) {
  const editor = useAnnouncementForm(props);
  const { announcement: t, list } = props.t;
  return (
    <EditorForm editor={editor} canSave={props.canSave} ui={props.ui}>
      <FieldCard title={t.messages}>
        <OrderedList
          name="messages"
          itemName={t.message}
          max={CONTENT_LIMITS.messages}
          add={t.add}
          empty={() => ({ text: "" })}
          t={list}
        >
          {(path) => (
            <TextField
              name={`${path}.text`}
              label={t.text}
              maxLength={CONTENT_LIMITS.message}
              required
            />
          )}
        </OrderedList>
        <TextField name="href" label={t.href} hint={t.hrefHint} />
      </FieldCard>
    </EditorForm>
  );
}
