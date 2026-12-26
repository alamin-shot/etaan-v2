import { buttonClasses } from "@/components/ui/button";
import type { DownloadLinkProps } from "@/types/components/shared/admin-page";

// A file from our own address (CSV). A plain link on purpose: Next.js would try to load it as a page.
export function DownloadLink({ href, children }: DownloadLinkProps) {
  return (
    <a
      href={href}
      download
      className={buttonClasses({
        variant: "outline",
        size: "sm",
        fullWidth: false,
      })}
    >
      {children}
    </a>
  );
}
