import { ROLE_GRID, ROLE_GRID_EXTRAS } from "@/config/admin/role-grid";
import { ADMIN_ACTIONS, ADMIN_MODULES } from "@/constants/admin/permissions";
import type { RoleArea, RolesText } from "@/types/admin/roles";

// The rights an own role can have, area by area, in words.
export function roleAreas(t: RolesText): RoleArea[] {
  const special: Readonly<Record<string, string>> = t.special;
  const names: Readonly<Record<string, string>> = t.areas;
  return ADMIN_MODULES.flatMap((area) => {
    const letters = ROLE_GRID[area];
    if (!letters) return [];
    const usual = Object.entries(ADMIN_ACTIONS)
      .filter(([letter]) => letters.includes(letter))
      .map(([, action]) => {
        const value = `${area}.${action}`;
        return { value, label: special[value] ?? t.actions[action] };
      });
    const extra = ROLE_GRID_EXTRAS.filter((code) =>
      code.startsWith(`${area}.`),
    ).map((value) => ({ value, label: special[value] ?? value }));
    return [
      { id: area, label: names[area] ?? area, rights: [...usual, ...extra] },
    ];
  });
}
