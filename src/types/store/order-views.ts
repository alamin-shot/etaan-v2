/** A named filter of the orders list; `search` is its query string without the search text. */
export type OrderListView = { name: string; search: string };

export type OrderViewsStore = {
  views: OrderListView[];
  /** The same name again replaces the old one. */
  save: (view: OrderListView) => void;
  remove: (name: string) => void;
};
