import { z } from "zod";

import { OVERVIEW_CARDS } from "@/constants/admin/overview";

export const cardsFormSchema = z.object({
  cards: z.array(
    z.object({ card: z.enum(OVERVIEW_CARDS), shown: z.boolean() }),
  ),
});
