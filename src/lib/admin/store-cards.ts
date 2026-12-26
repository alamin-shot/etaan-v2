import {
  ADMIN_COOKIE_PATH,
  OVERVIEW_CARDS_COOKIE,
} from "@/constants/admin/cookie-names";
import { cardsValue } from "@/lib/admin/overview-cards";
import type { OverviewCard } from "@/types/admin/overview";

const YEAR_S = 31_536_000;

// None ticked = all of them again, so the overview is never empty.
export function storeCards(cards: readonly OverviewCard[]) {
  const age = cards.length ? YEAR_S : 0;
  document.cookie = `${OVERVIEW_CARDS_COOKIE}=${cardsValue(cards)}; Path=${ADMIN_COOKIE_PATH}; Max-Age=${age}; SameSite=Strict`;
}
