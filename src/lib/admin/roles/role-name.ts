import type { RoleOf } from "@/types/admin/roles";
import type { AdminMessages } from "@/types/forms/admin";

// "Support" for a built-in role, the owner's own name for the others.
export function roleName(
  { role, roleName: own }: RoleOf,
  names: AdminMessages["roles"],
) {
  const known: Readonly<Record<string, string>> = names;
  return own ?? known[role] ?? role;
}
