import { Button } from "@/components/ui/button";
import { requireStaff } from "@/lib/admin/require-staff";
import type { NewButtonProps } from "@/types/components/shared/admin-page";

// "New …", only for roles that may add one.
export async function NewLink<T extends string>({
  href,
  label,
  permission,
}: NewButtonProps<T>) {
  const staff = await requireStaff(href);
  if (!staff.permissions.includes(permission)) return null;
  return (
    <Button href={href} prefetch={false} size="sm">
      {label}
    </Button>
  );
}
