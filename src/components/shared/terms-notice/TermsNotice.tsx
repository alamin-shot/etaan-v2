import Link from "next/link";

import type { TermsNoticeProps } from "@/types/components/shared/terms-notice";

const LINK = "font-semibold underline";

// One line of text with {terms} and {privacy} as links (D-241): under "Send code" and above
// "Place order" (D-282 Q7).
export function TermsNotice({ text, terms, privacy }: TermsNoticeProps) {
  const parts = text.split(/(\{terms\}|\{privacy\})/);
  return (
    <p className="text-center text-sm text-fg-muted">
      {parts.map((part, index) =>
        part === "{terms}" ? (
          <Link key={index} href="/terms" prefetch={false} className={LINK}>
            {terms}
          </Link>
        ) : part === "{privacy}" ? (
          <Link key={index} href="/privacy" prefetch={false} className={LINK}>
            {privacy}
          </Link>
        ) : (
          part
        ),
      )}
    </p>
  );
}
