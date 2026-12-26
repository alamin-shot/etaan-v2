"use client";

import dynamic from "next/dynamic";

import { FaqFields } from "./FaqFields";
import { DraftNotice } from "@/components/shared/admin/DraftNotice";
import { EditorForm, FieldCard } from "@/components/shared/admin/editor";
import {
  CheckboxField,
  TextareaField,
  TextField,
} from "@/components/shared/form";
import { Skeleton } from "@/components/ui/skeleton";
import { CONTENT_LIMITS } from "@/constants/admin/content";
import { usePageForm } from "@/hooks/admin/content/use-page-form";
import type { PageFormProps } from "@/types/components/pages/admin-content-page";

// The editor's code loads only here (D-165).
const TextEditor = dynamic(
  () => import("./TextEditor").then((module) => module.TextEditor),
  { ssr: false, loading: () => <Skeleton className="h-96 rounded-control" /> },
);

export function PageForm(props: PageFormProps) {
  const { editor, hasDraft, restore, forget } = usePageForm(props);
  const { canSave, withFaq, info, ui, t: texts } = props;
  const t = texts.page;
  return (
    <div className="flex flex-col gap-4">
      {hasDraft && canSave ? (
        <DraftNotice
          onRestore={restore}
          onDiscard={forget}
          t={{ ...t, text: t.draft }}
        />
      ) : null}
      <EditorForm editor={editor} canSave={canSave} info={info} ui={ui}>
        <FieldCard title={t.title}>
          <TextField
            name="title"
            label={t.title}
            hideLabel
            maxLength={CONTENT_LIMITS.pageTitle}
            required
          />
          <TextareaField
            name="description"
            label={t.description}
            hint={t.descriptionHint}
            rows={2}
            maxLength={CONTENT_LIMITS.description}
            showCounter
          />
        </FieldCard>
        {props.saved.hidden === undefined ? null : (
          <FieldCard title={texts.own.shown} description={texts.own.shownHint}>
            <CheckboxField name="shown" label={texts.own.shown} />
          </FieldCard>
        )}
        <FieldCard title={t.text}>
          <TextEditor label={t.text} canEdit={canSave} t={texts.editor} />
        </FieldCard>
        {withFaq ? <FaqFields t={texts} /> : null}
      </EditorForm>
    </div>
  );
}
