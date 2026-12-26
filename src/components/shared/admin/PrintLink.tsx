import { Button } from "@/components/ui/button";
import type { PrintLinkProps } from "@/types/components/shared/admin-page";

// Opens a print page in its own tab.
export function PrintLink({ href, children }: PrintLinkProps) {
  return (
    <Button
      href={href}
      prefetch={false}
      target="_blank"
      variant="outline"
      size="sm"
    >
      {children}
    </Button>
  );
}
