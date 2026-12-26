import { LIST_PARAM } from "@/constants/admin/list";
import type { RawSearchParams } from "@/types/params/listing";

const ID = /^[a-zA-Z0-9_-]{1,120}$/;

// The thing whose quick view is open (?panel=…), or null.
export function panelId(params: RawSearchParams) {
  const id = params[LIST_PARAM.panel];
  return typeof id === "string" && ID.test(id) ? id : null;
}

// The list's own view: opening a quick view changes nothing in it, so ticks stay.
export function listView(params: URLSearchParams) {
  const view = new URLSearchParams(params);
  view.delete(LIST_PARAM.panel);
  return view.toString();
}
