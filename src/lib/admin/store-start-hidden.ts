import {
  ADMIN_COOKIE_PATH,
  ADMIN_START_COOKIE,
} from "@/constants/admin/cookie-names";

const YEAR_S = 31_536_000;

export function storeStartHidden() {
  document.cookie = `${ADMIN_START_COOKIE}=off; Path=${ADMIN_COOKIE_PATH}; Max-Age=${YEAR_S}; SameSite=Strict`;
}
