import { MessageForm } from "./MessageForm";
import { ListEmpty } from "@/components/shared/admin/list";
import { ItemMenu } from "@/components/shared/admin/list/tools/ItemMenu";
import { Card } from "@/components/ui/card";
import type { MessagesListProps } from "@/types/admin/messages";

// Every template with its whole text.
export function MessagesList(props: MessagesListProps) {
  const { items, canEdit, actions, text, t, ui } = props;
  if (!items.length) return <ListEmpty text={t.empty} />;
  return (
    <ul className="flex flex-col gap-4">
      {items.map((message) => (
        <li key={message.id}>
          <Card variant="outlined" className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="me-auto text-sm font-semibold break-words">
                {message.name}
              </h2>
              {canEdit ? (
                <MessageForm
                  key={message.version}
                  message={message}
                  t={t}
                  ui={ui}
                />
              ) : null}
              <ItemMenu
                kind="messages"
                row={message}
                actions={actions}
                t={text}
              />
            </div>
            <p className="text-sm break-words whitespace-pre-line">
              {message.text}
            </p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
