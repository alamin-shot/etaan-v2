import { z } from "zod";

const shown = z.boolean();

// "Arrange menu": which entries and favourites stay.
export const menuChoiceSchema = z.object({
  items: z.array(z.object({ id: z.string(), shown })),
  favourites: z.array(z.object({ href: z.string(), shown })),
});
