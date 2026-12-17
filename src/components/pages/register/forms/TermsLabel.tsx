import Link from "next/link";

import type { AuthTextProps } from "@/types/components/pages/auth";

const LINK = "font-semibold underline";

// "I accept the {terms} and the {privacy}." with both names as links (D-141).
export function TermsLabel({ t }: AuthTextProps) {
  const parts = t.termsText.split(/(\{terms\}|\{privacy\})/);
  return (
    <>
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
    </>
  );
}
