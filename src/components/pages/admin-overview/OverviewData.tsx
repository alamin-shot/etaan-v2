import { cookies } from "next/headers";

import { ChooseCards } from "./cards/ChooseCards";
import { OverviewCards } from "./sections/OverviewCards";
import { OVERVIEW_CARDS_COOKIE } from "@/constants/admin/cookie-names";
import { OVERVIEW_CARDS } from "@/constants/admin/overview";
import { cardsValue, hasCard, parseCards } from "@/lib/admin/overview-cards";
import { parseOverviewParams } from "@/lib/admin/parse-overview-params";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { overviewSchema } from "@/validations/api/admin/overview-schemas";
import type { OverviewViewProps } from "@/types/components/pages/admin-overview";

// All numbers, rendered on the server for the range in the URL. A failed load throws to the
// console error page ("Try again"). The permission check and the data load side by side (the backend
// checks the token itself); a refusal wins.
export async function OverviewData({ searchParams }: OverviewViewProps) {
  const query = parseOverviewParams(await searchParams);
  const returnTo = `/admin?${new URLSearchParams(Object.entries(query).filter(([, v]) => v)).toString()}`;
  const [, t, office, store, result] = await Promise.all([
    requirePermission("overview.view", returnTo),
    getDictionary("admin"),
    getDictionary("adminOffice"),
    cookies(),
    staffData(
      { method: "GET", path: "/admin/overview", query },
      overviewSchema,
    ),
  ]);
  if (!result.ok) throw new Error(`Overview failed: ${result.error.code}`);
  const overview = result.data;
  const cards = parseCards(store.get(OVERVIEW_CARDS_COOKIE)?.value);
  return (
    <>
      <OverviewCards overview={overview} cards={cards} t={t} />
      <ChooseCards
        key={cardsValue(cards)}
        cards={[
          ...cards.map((card) => ({ card, shown: true })),
          ...OVERVIEW_CARDS.filter((card) => !cards.includes(card)).map(
            (card) => ({ card, shown: false }),
          ),
        ].filter(({ card }) => hasCard(overview, card))}
        t={office.cards}
        ui={uiText(t)}
      />
    </>
  );
}
