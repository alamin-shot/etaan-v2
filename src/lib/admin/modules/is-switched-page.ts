import { ADMIN_SWITCH_PAGES } from "@/config/admin/module-pages";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";

// True for a page of a part that is switched on (D-312).
export const isSwitchedPage = (pathname: string, value?: string) =>
  ADMIN_SWITCH_PAGES.some(
    ({ module, pattern }) =>
      pattern.test(pathname) && isModuleOn(module, value),
  );
