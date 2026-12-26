import { OVERVIEW_CARDS, WIDE_CARDS } from "@/constants/admin/overview";
import type { OverviewCard } from "@/types/admin/overview";
import type { Overview } from "@/types/api/admin/overview";

const isCard = (text: string): text is OverviewCard =>
  OVERVIEW_CARDS.some((card) => card === text);
const isWide = (card: OverviewCard) => WIDE_CARDS.some((one) => one === card);

// "kpis.stock" ⇄ the chosen cards in order. No cookie, or one we can't read: all of them.
export function parseCards(value: string | undefined): OverviewCard[] {
  const cards = [...new Set((value ?? "").split("."))].filter(isCard);
  return cards.length ? cards : [...OVERVIEW_CARDS];
}

// The backend sends some cards only to roles that may see them.
export const hasCard = (overview: Overview, card: OverviewCard) =>
  !(
    (card === "recent" && !overview.recentOrders) ||
    (card === "sources" && !overview.ordersBySource) ||
    (card === "sizes" && !overview.bestSizes)
  );

export const cardsValue = (cards: readonly OverviewCard[]) => cards.join(".");

// Rows of the page: a wide card alone, the small ones that follow each other side by side.
export function cardRows(cards: readonly OverviewCard[]) {
  const rows: OverviewCard[][] = [];
  cards.forEach((card, index) => {
    const before = cards[index - 1];
    if (isWide(card) || !before || isWide(before)) rows.push([card]);
    else rows.at(-1)?.push(card);
  });
  return rows;
}
