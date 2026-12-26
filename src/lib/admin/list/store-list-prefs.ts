import {
  ADMIN_COOKIE_PATH,
  ADMIN_LISTS_COOKIE,
} from "@/constants/admin/cookie-names";
import { listPrefsValue, parseListPrefs } from "@/lib/admin/list/list-prefs";
import type { ListName, ListPrefs } from "@/types/admin/list-tools";

const YEAR_S = 31_536_000;

// Remembers one list's columns and size in this browser; the server draws the list with it.
export function storeListPrefs(list: ListName, prefs: ListPrefs) {
  const now = document.cookie
    .split("; ")
    .find((one) => one.startsWith(`${ADMIN_LISTS_COOKIE}=`))
    ?.slice(ADMIN_LISTS_COOKIE.length + 1);
  const value = listPrefsValue({ ...parseListPrefs(now), [list]: prefs });
  document.cookie = `${ADMIN_LISTS_COOKIE}=${value}; Path=${ADMIN_COOKIE_PATH}; Max-Age=${YEAR_S}; SameSite=Strict`;
}
