import { Button } from "@/components/ui/button";
import type { RowLinkProps } from "@/types/components/shared/admin-page";

// A second page of a list, at the end of its title row.
export function HeaderLink<T extends string>({
  href,
  children,
}: RowLinkProps<T>) {
  return (
    <Button href={href} prefetch={false} variant="outline" size="sm">
      {children}
    </Button>
  );
}
