import Link from "next/link";

import type { AuthTextProps } from "@/types/components/pages/auth";

const LINK = "font-semibold underline";

// "By continuing, you agree to our {terms} and {privacy}." with both as links (D-241).
export function TermsNotice({ t }: AuthTextProps) {
  const parts = t.termsNotice.split(/(\{terms\}|\{privacy\})/);
  return (
    <p className="text-center text-sm text-fg-muted">
      {parts.map((part, index) =>
        part === "{terms}" ? (
          <Link key={index} href="/terms" prefetch={false} className={LINK}>
            {t.termsLink}
          </Link>
        ) : part === "{privacy}" ? (
          <Link key={index} href="/privacy" prefetch={false} className={LINK}>
            {t.privacyLink}
          </Link>
        ) : (
          part
        ),
      )}
    </p>
  );
}
