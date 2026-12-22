// The only events we send to GA4 (plan 05 §2–3). Amounts in taka, as GA4 expects; never a name, phone,
// address or email.
export type AnalyticsItem = {
  item_id: string;
  item_name: string;
  item_variant?: string;
  price?: number;
  quantity?: number;
};

type Basket = { currency?: "BDT"; value?: number; items: AnalyticsItem[] };

type EventParams = {
  page_view: Record<string, never>;
  view_item_list: { item_list_name: string; items: AnalyticsItem[] };
  view_item: Basket;
  add_to_cart: Basket;
  remove_from_cart: Basket;
  view_cart: Basket;
  begin_checkout: Basket;
  add_shipping_info: Basket;
  add_payment_info: Basket & { payment_type: string };
  purchase: Basket & { transaction_id: string; shipping: number };
  web_vitals: {
    metric_name: string;
    metric_value: number;
    metric_rating: string;
    metric_id: string;
    device: "phone" | "desktop";
  };
};

export type AnalyticsEvent = {
  [Name in keyof EventParams]: { name: Name; params: EventParams[Name] };
}[keyof EventParams];

// What Google's tag understands.
export type GtagCommand =
  | ["js", Date]
  | ["config", string, Record<string, unknown>]
  | ["consent", "default" | "update", Record<string, ConsentValue>]
  | ["event", string, Record<string, unknown>];

type ConsentValue = "granted" | "denied";
