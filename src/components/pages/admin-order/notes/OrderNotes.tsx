import { NoteForm } from "./NoteForm";
import { NotesPanel } from "@/components/shared/admin/NotesPanel";
import type { OrderNotesProps } from "@/types/components/pages/admin-order";

// Notes between staff ("called, no answer"), newest first. The customer never sees them.
export function OrderNotes({ order, canAdd, t }: OrderNotesProps) {
  return (
    <NotesPanel
      owner={{ kind: "orders", id: order.id }}
      id="order-notes"
      title={t.notes}
      notes={order.notes}
      t={t.note}
    >
      {canAdd ? <NoteForm orderId={order.id} t={t} /> : null}
    </NotesPanel>
  );
}
