import {
  DEFAULT_LIST_SIZE,
  LIST_SIZES,
  LIST_SORTS,
} from "@/constants/admin/list-tools";
import type {
  AllListPrefs,
  ListName,
  ListPrefs,
  ListSize,
} from "@/types/admin/list-tools";

const COLUMN = /^[a-zA-Z]{1,20}$/;
const isList = (name: string): name is ListName => name in LIST_SORTS;
const toSize = (text: string | undefined): ListSize =>
  LIST_SIZES.find((size) => String(size) === text) ?? DEFAULT_LIST_SIZE;

export const DEFAULT_PREFS: ListPrefs = { size: DEFAULT_LIST_SIZE, hidden: [] };

// "suppliers:25:spent.last~discounts:50:" ⇄ per list the rows per page and the hidden columns.
// Anything we can't read is left out.
export function parseListPrefs(value: string | undefined): AllListPrefs {
  const all: AllListPrefs = {};
  for (const part of (value ?? "").split("~")) {
    const [name = "", size, hidden = ""] = part.split(":");
    if (!isList(name)) continue;
    const columns = hidden.split(".").filter((id) => COLUMN.test(id));
    all[name] = { size: toSize(size), hidden: columns };
  }
  return all;
}

export const listPrefsValue = (all: AllListPrefs) =>
  Object.entries(all)
    .map(([name, { size, hidden }]) => `${name}:${size}:${hidden.join(".")}`)
    .join("~");
