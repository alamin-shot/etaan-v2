import { AUTH_COOKIE } from "@/constants/auth/cookie-names";
import { THEME_STORAGE_KEY } from "@/constants/theme/themes";

// Fixed string, the only approved dangerouslySetInnerHTML (D-186). Runs before first paint and
// accepts only "light" or "dark" (next 16.4.6 guide: preventing-flash-before-hydration, Themes).
// D-249: also marks <html data-session> when the `sx` session stamp exists, so /login can keep its
// form invisible while a silent renewal decides (no flash). It reads no cookie value.
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}if(/(?:^|;\\s*)${AUTH_COOKIE.expiry}=/.test(document.cookie))document.documentElement.setAttribute("data-session","")})()`;
