import { THEME_STORAGE_KEY } from "@/constants/theme/themes";

// Fixed string, the only approved dangerouslySetInnerHTML (D-186). Runs before first paint and
// accepts only "light" or "dark" (next 16.4.6 guide: preventing-flash-before-hydration, Themes).
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
