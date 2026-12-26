import {
  ADMIN_ACTIONS,
  ADMIN_MODULES,
  EXTRA_PERMISSIONS,
} from "@/constants/admin/permissions";
import { ROLE_MATRIX } from "@/config/admin/role-matrix";
import { ROLE_EXTRAS } from "@/config/admin/role-extras";
import type { PermissionCode, StaffRole } from "@/types/admin/staff";

const LETTERS = Object.entries(ADMIN_ACTIONS);

// Every permission code a role has (D-149). Used by the mock backend; the real backend owns the
// same matrix and sends the codes with the staff profile.
export function permissionsForRole(role: StaffRole): PermissionCode[] {
  const row = ROLE_MATRIX[role];
  const codes: PermissionCode[] = [];
  for (const area of ADMIN_MODULES) {
    const letters = row === "all" ? "VCEDXA" : (row[area] ?? "");
    for (const [letter, action] of LETTERS) {
      if (letters.includes(letter)) codes.push(`${area}.${action}`);
    }
  }
  const extras = row === "all" ? EXTRA_PERMISSIONS : (ROLE_EXTRAS[role] ?? []);
  return [...codes, ...extras];
}
