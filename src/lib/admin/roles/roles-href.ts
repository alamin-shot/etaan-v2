export const ROLES_HREF = "/admin/staff/roles";
export const roleHref = (id: string) => `${ROLES_HREF}/${id}` as const;
