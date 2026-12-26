import { CustomerNoteForm } from "@/components/pages/admin-customer/forms/CustomerNoteForm";
import { NotesPanel } from "@/components/shared/admin/NotesPanel";
import type { CustomerNotesProps } from "@/types/components/pages/admin-customer";

// What staff should know about this customer.
export function CustomerNotes({ notes, canAdd, ...rest }: CustomerNotesProps) {
  const t = rest.t.notes;
  return (
    <NotesPanel
      owner={{ kind: "customers", id: rest.customer.id }}
      id="customer-notes"
      title={t.heading}
      notes={notes}
      t={t}
    >
      {canAdd ? <CustomerNoteForm {...rest} /> : null}
    </NotesPanel>
  );
}
