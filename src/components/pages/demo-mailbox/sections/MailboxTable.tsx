import { formatDateTime } from "@/lib/date/format-date-time";
import type { MailboxTableProps } from "@/types/components/pages/demo-mailbox";

const CELL = "border-b border-border px-3 py-2 text-left align-top";

// The fake messages, newest first: who it went to, what kind, when, and its link or code.
// Links are plain anchors: a full load, like opening a link from a real email.
export function MailboxTable({ t, messages }: MailboxTableProps) {
  if (messages.length === 0)
    return <p className="text-fg-muted">{t.mailboxEmpty}</p>;
  const typeLabel = {
    "verify-email": t.mailboxVerifyEmail,
    "reset-password": t.mailboxResetPassword,
    "sign-in-code": t.mailboxSignInCode,
    "sign-up-attempt": t.mailboxSignUpAttempt,
  };
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr>
            {[
              t.mailboxTo,
              t.mailboxMessage,
              t.mailboxSent,
              t.mailboxLinkOrCode,
            ].map((heading) => (
              <th key={heading} scope="col" className={`${CELL} font-semibold`}>
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {messages.map((message) => (
            <tr key={message.id}>
              <td className={CELL}>{message.to}</td>
              <td className={CELL}>{typeLabel[message.type]}</td>
              <td className={CELL}>{formatDateTime(message.sentAt)}</td>
              <td className={CELL}>
                {message.link ? (
                  <a href={message.link} className="font-semibold underline">
                    {t.mailboxOpenLink}
                  </a>
                ) : (
                  <span
                    className="font-mono text-base"
                    data-testid="mailbox-code"
                  >
                    {message.code}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
