import Link from "next/link";

import type { AuthAltLinkProps } from "@/types/components/features/auth";

// A quiet "go elsewhere" line under an auth form ("Forgot password?", "Already have an account?").
export function AuthAltLink({ text, label, href }: AuthAltLinkProps) {
  return (
    <p className="text-sm text-fg-muted">
      {text && <>{text} </>}
      <Link
        href={href}
        prefetch={false}
        className="font-semibold text-fg underline"
      >
        {label}
      </Link>
    </p>
  );
}
