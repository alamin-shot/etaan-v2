import { FieldCard, OrderedList } from "@/components/shared/admin/editor";
import { TextareaField, TextField } from "@/components/shared/form";
import { CONTENT_LIMITS } from "@/constants/admin/content";
import type { FaqFieldsProps } from "@/types/components/pages/admin-content-page";

const empty = () => ({ anchorId: "", question: "", answer: "" });

// The questions and answers of a page, in order.
export function FaqFields({ t: { page: t, list } }: FaqFieldsProps) {
  return (
    <FieldCard title={t.faq}>
      <OrderedList
        name="faq"
        itemName={t.questionN}
        max={CONTENT_LIMITS.faq}
        add={t.addQuestion}
        empty={empty}
        t={list}
      >
        {(path) => (
          <>
            <TextField
              name={`${path}.question`}
              label={t.question}
              maxLength={CONTENT_LIMITS.question}
              required
            />
            <TextareaField
              name={`${path}.answer`}
              label={t.answer}
              rows={3}
              maxLength={CONTENT_LIMITS.answer}
              required
            />
          </>
        )}
      </OrderedList>
    </FieldCard>
  );
}
