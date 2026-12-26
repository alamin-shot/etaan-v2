import type { AdminSwitch } from "@/types/admin/modules";

// Is this part of the admin switched on (D-312)? "all" = every part. Read when asked, so a restart
// with another value is enough. Server only by use: the browser never has the variable.
export function isModuleOn(
  module: AdminSwitch,
  value = process.env.ADMIN_MODULES,
) {
  const names = (value ?? "").split(",").map((name) => name.trim());
  return names.includes("all") || names.includes(module);
}
