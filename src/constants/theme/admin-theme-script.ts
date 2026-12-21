import {
  ADMIN_THEME_STORAGE_KEY,
  SYSTEM_DARK_QUERY,
} from "@/constants/admin/theme";

// Fixed string, the admin's version of THEME_SCRIPT (D-186, D-273). Runs before first paint; only
// "light", "dark" and "system" (= the device's setting) are accepted, anything else stays dark.
export const ADMIN_THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${ADMIN_THEME_STORAGE_KEY}");if(t==="system")t=matchMedia("${SYSTEM_DARK_QUERY}").matches?"dark":"light";if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
