import type {
  AdminActivityText,
  FieldNames,
  KindFieldNames,
} from "@/types/components/pages/admin-activity";

// The field's name in words: the kind's own name first (D-342), then the shared one.
// "stock navy / XL" keeps its colour and size; one we have no words for shows as the backend sent it.
export function fieldName(kind: string, field: string, t: AdminActivityText) {
  const own: KindFieldNames = t.fieldsByKind;
  const shared: FieldNames = t.fields;
  return (
    own[kind]?.[field] ??
    shared[field] ??
    field.replace(/^stock(?= )/, t.fields.stock)
  );
}
