import type { z } from "zod";

import type {
  ITEM_ACTIONS,
  ITEM_KINDS,
  ITEM_UNDO,
} from "@/constants/admin/items";
import type tools from "@/messages/en/admin-tools.json";
import type {
  binItemSchema,
  binListSchema,
  binQuerySchema,
  itemChangeSchema,
  itemUseSchema,
} from "@/validations/api/admin/item-schemas";

export type ItemKind = keyof typeof ITEM_KINDS;
export type ItemAction = (typeof ITEM_ACTIONS)[number];
export type UndoableAction = keyof typeof ITEM_UNDO;
export type ItemChange = z.output<typeof itemChangeSchema>;
export type ItemUse = z.output<typeof itemUseSchema>;
export type BinItem = z.output<typeof binItemSchema>;
export type BinList = z.output<typeof binListSchema>;
export type BinQuery = z.output<typeof binQuerySchema>;

export type ToolsText = typeof tools;
export type ItemsText = ToolsText["items"];

/** Why the last action did not work, for some things or for all of them. */
export type ItemProblems = { text: string; items: ItemChange["failed"] };
