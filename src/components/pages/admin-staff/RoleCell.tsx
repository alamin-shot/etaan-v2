import Link from "next/link";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { roleName } from "@/lib/admin/roles/role-name";
import { roleHref } from "@/lib/admin/roles/roles-href";
import type { RoleCellProps } from "@/types/components/pages/admin-staff";

// Someone's role; it opens the page with what that role may do.
export function RoleCell({ row, names }: RoleCellProps) {
  const name = roleName(row, names);
  if (!isModuleOn("roles")) return name;
  return (
    <Link
      href={roleHref(row.role)}
      className="underline underline-offset-4 hover:text-accent"
    >
      {name}
    </Link>
  );
}
