import { NoteForm } from "./NoteForm";
import { Panel } from "@/components/shared/admin";
import { formatDateTime } from "@/lib/date/format-date-time";
import { fill } from "@/lib/text/fill";
import type { OrderNotesProps } from "@/types/components/pages/admin-order";

// Notes between staff ("called, no answer"), newest first. The customer never sees them.
export function OrderNotes({ order, canAdd, t }: OrderNotesProps) {
  return (
    <Panel id="order-notes" title={t.notes}>
      <div className="flex flex-col gap-5 p-5">
        {canAdd ? <NoteForm orderId={order.id} t={t} /> : null}
        {order.notes.length ? (
          <ul className="flex flex-col gap-4 text-sm">
            {order.notes.map((note) => (
              <li key={note.id}>
                <p className="break-words whitespace-pre-line">{note.text}</p>
                <p className="text-xs text-fg-muted">
                  {fill(t.note.by, {
                    name: note.author,
                    date: formatDateTime(note.at),
                  })}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-fg-muted">{t.note.empty}</p>
        )}
      </div>
    </Panel>
  );
}
