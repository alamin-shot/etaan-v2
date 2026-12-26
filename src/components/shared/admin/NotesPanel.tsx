import { NoteActions } from "./NoteActions";
import { Panel } from "./Panel";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { formatFullTime } from "@/lib/date/format-full-time";
import { fill } from "@/lib/text/fill";
import type { NotesPanelProps } from "@/types/components/shared/admin-panel";

// Notes between staff, newest first, with the form for a new one above. Customers never see them.
export async function NotesPanel(props: NotesPanelProps) {
  const { id, title, owner, notes, t, children } = props;
  const [admin, tools] = await Promise.all([
    getDictionary("admin"),
    getDictionary("adminTools"),
  ]);
  const canChange = isModuleOn("listTools");
  return (
    <Panel id={id} title={title}>
      <div className="flex flex-col gap-5 p-5">
        {children}
        {notes.length ? (
          <ul className="flex flex-col gap-4 text-sm">
            {notes.map((note) => (
              <li key={note.id}>
                <p className="break-words whitespace-pre-line">{note.text}</p>
                <div className="flex flex-wrap items-center gap-x-3 text-xs text-fg-muted">
                  <p>
                    {fill(t.by, {
                      name: note.author,
                      date: formatFullTime(note.at),
                    })}
                  </p>
                  {note.mine && canChange ? (
                    <NoteActions
                      key={note.text}
                      owner={owner}
                      note={{ id: note.id, text: note.text }}
                      t={tools.notes}
                      ui={uiText(admin)}
                    />
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-fg-muted">{t.empty}</p>
        )}
      </div>
    </Panel>
  );
}
