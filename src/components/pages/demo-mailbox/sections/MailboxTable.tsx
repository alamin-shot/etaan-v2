import { formatDateTime } from "@/lib/date/format-date-time";
import type { MailboxTableProps } from "@/types/components/pages/demo-mailbox";

const CELL = "border-b border-border px-3 py-2 text-left align-top";

// The fake messages, newest first: who it went to (phone or email), what kind, when, and the code.
export function MailboxTable({ t, messages }: MailboxTableProps) {
  if (messages.length === 0)
    return <p className="text-fg-muted">{t.mailboxEmpty}</p>;
  const typeLabel = {
    "sign-in-code": t.mailboxSignInCode,
    "order-code": t.mailboxOrderCode,
  };
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr>
            {[t.mailboxTo, t.mailboxMessage, t.mailboxSent, t.mailboxCode].map(
              (heading) => (
                <th
                  key={heading}
                  scope="col"
                  className={`${CELL} font-semibold`}
                >
                  {heading}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {messages.map((message) => (
            <tr key={message.id}>
              <td className={CELL}>{message.to}</td>
              <td className={CELL}>{typeLabel[message.type]}</td>
              <td className={CELL}>{formatDateTime(message.sentAt)}</td>
              <td className={CELL}>
                <span
                  className="font-mono text-base"
                  data-testid="mailbox-code"
                >
                  {message.code}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
